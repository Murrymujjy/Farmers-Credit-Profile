"""
Farmers Credit Profile API
--------------------------
FastAPI backend that powers the Farmers Credit Profile website. It serves
the trained ML models behind clean REST endpoints used by the React
frontend for: single farmer scoring, batch (CSV) scoring for lenders, a
natural-language chatbot, and model/insight metadata for the analytics
dashboard.
"""
from pathlib import Path
from typing import Literal, Optional

import io
import re

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

MODELS_DIR = Path(__file__).parent / "models"

FEATURE_ORDER = [
    "age",
    "years_in_community",
    "education_level",
    "phone_access",
    "sector",
    "women_support_access",
]

# The pickled models were trained with these exact column names.
MODEL_FEATURE_NAMES = [
    "age",
    "years_lived_in_community",
    "level_of_education",
    "phone_access",
    "sector",
    "women_access",
]

# Human-readable education levels -> encoded value used by the trained models.
EDUCATION_LEVELS: dict[str, int] = {
    "No formal education": 0,
    "Nursery": 0,
    "Quaranic / Integrated Quaranic": 1,
    "Other religious education": 1,
    "Primary": 2,
    "Adult education": 2,
    "Junior secondary": 3,
    "Modern school": 3,
    "Lower / Upper 6": 3,
    "Senior secondary": 4,
    "Secondary vocational / technical / commercial": 4,
    "Teacher training": 5,
    "Tertiary vocational / technical / commercial": 5,
    "Polytechnic / professional": 6,
    "National Certificate of Education (NCE)": 6,
    "1st Degree": 6,
    "Higher degree (postgraduate)": 7,
    "Other": 8,
}

SECTORS: dict[str, int] = {"rural": 1, "urban": 0}

TIPS = [
    "Stay longer in your community to build a stronger local track record.",
    "Complete at least a secondary education where possible.",
    "Maintain phone access so lenders and cooperatives can reach you.",
    "Join a cooperative or a women-focused support group if available.",
    "Keep simple, consistent records of your harvests and sales.",
]


def _load_model(filename: str):
    path = MODELS_DIR / filename
    try:
        model = joblib.load(path)
        # Sanity check: must expose predict(); some checked-in .pkl files are
        # corrupt placeholders and should be skipped rather than crash the API.
        if not hasattr(model, "predict"):
            return None
        return model
    except Exception:
        return None


MODEL_REGISTRY: dict[str, dict] = {
    "logistic_regression": {
        "label": "Logistic Regression",
        "description": "A statistical model that estimates the probability of loan approval.",
        "model": _load_model("models_logistic_regression_model.pkl"),
    },
    "decision_tree": {
        "label": "Decision Tree",
        "description": "A rule-based model that splits farmer attributes into decision branches.",
        "model": _load_model("models_decision_tree_model.pkl"),
    },
    "random_forest": {
        "label": "Random Forest",
        "description": "An ensemble of decision trees that votes on the final outcome.",
        "model": _load_model("models_random_forest_model.pkl"),
    },
}

DEFAULT_MODEL_KEY = next(
    (key for key, info in MODEL_REGISTRY.items() if info["model"] is not None),
    None,
)


class FarmerProfile(BaseModel):
    age: int = Field(..., ge=16, le=100)
    years_in_community: int = Field(..., ge=0, le=90)
    education_level: str
    phone_access: bool
    sector: Literal["rural", "urban"]
    women_support_access: bool
    model: Optional[str] = None


class ChatbotQuery(BaseModel):
    prompt: str


app = FastAPI(
    title="Farmers Credit Profile API",
    description="ML-powered creditworthiness scoring for smallholder farmers.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _resolve_model(model_key: Optional[str]):
    key = model_key or DEFAULT_MODEL_KEY
    if key is None or key not in MODEL_REGISTRY or MODEL_REGISTRY[key]["model"] is None:
        raise HTTPException(status_code=503, detail="No trained model is currently available.")
    return key, MODEL_REGISTRY[key]["model"]


def _encode_profile(profile: FarmerProfile) -> pd.DataFrame:
    education_code = EDUCATION_LEVELS.get(profile.education_level)
    if education_code is None:
        raise HTTPException(status_code=422, detail=f"Unknown education_level '{profile.education_level}'.")
    row = [[
        profile.age,
        profile.years_in_community,
        education_code,
        int(profile.phone_access),
        SECTORS[profile.sector],
        int(profile.women_support_access),
    ]]
    return pd.DataFrame(row, columns=MODEL_FEATURE_NAMES)


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "models_available": [k for k, v in MODEL_REGISTRY.items() if v["model"] is not None],
    }


@app.get("/api/models")
def list_models():
    return {
        "default": DEFAULT_MODEL_KEY,
        "models": [
            {"key": key, "label": info["label"], "description": info["description"], "available": info["model"] is not None}
            for key, info in MODEL_REGISTRY.items()
        ],
    }


@app.get("/api/education-levels")
def education_levels():
    return {"levels": list(EDUCATION_LEVELS.keys())}


@app.post("/api/predict")
def predict(profile: FarmerProfile):
    model_key, model = _resolve_model(profile.model)
    X = _encode_profile(profile)
    prediction = int(model.predict(X)[0])
    probability = float(model.predict_proba(X)[0][1]) if hasattr(model, "predict_proba") else None
    return {
        "model": model_key,
        "prediction": prediction,
        "approved": prediction == 1,
        "confidence": probability,
        "tips": TIPS,
    }


@app.post("/api/predict/batch")
async def predict_batch(file: UploadFile = File(...), model: Optional[str] = None):
    model_key, ml_model = _resolve_model(model)

    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode("utf-8")))
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read the uploaded file as CSV.")

    if not set(FEATURE_ORDER).issubset(df.columns):
        missing = set(FEATURE_ORDER) - set(df.columns)
        raise HTTPException(status_code=422, detail=f"Missing required columns: {sorted(missing)}")

    X = df[FEATURE_ORDER].copy()
    X.columns = MODEL_FEATURE_NAMES
    predictions = ml_model.predict(X)
    probabilities = ml_model.predict_proba(X)[:, 1] if hasattr(ml_model, "predict_proba") else [None] * len(predictions)

    df = df.copy()
    df["prediction"] = [int(p) for p in predictions]
    df["approved"] = [bool(p == 1) for p in predictions]
    df["confidence"] = [float(p) if p is not None else None for p in probabilities]

    approved_count = int(sum(df["approved"]))
    total = len(df)

    return {
        "model": model_key,
        "rows": df.to_dict("records"),
        "summary": {
            "total": total,
            "approved": approved_count,
            "declined": total - approved_count,
            "approval_rate": round(approved_count / total, 4) if total else 0,
        },
    }


@app.get("/api/predict/batch/sample-csv")
def sample_csv():
    sample = pd.DataFrame({
        "age": [35, 42, 24, 55],
        "years_in_community": [10, 7, 2, 20],
        "education_level": [4, 6, 2, 0],
        "phone_access": [1, 0, 1, 0],
        "sector": [1, 0, 1, 1],
        "women_support_access": [1, 0, 0, 1],
    })
    return {"csv": sample.to_csv(index=False)}


@app.get("/api/insights/feature-importance")
def feature_importance(model: Optional[str] = None):
    model_key, ml_model = _resolve_model(model)

    if hasattr(ml_model, "feature_importances_"):
        importances = np.asarray(ml_model.feature_importances_, dtype=float)
    elif hasattr(ml_model, "coef_"):
        importances = np.abs(np.asarray(ml_model.coef_, dtype=float)).flatten()
    else:
        raise HTTPException(status_code=422, detail="Selected model does not expose feature importances.")

    total = importances.sum() or 1.0
    normalized = importances / total

    return {
        "model": model_key,
        "features": [
            {"feature": name, "importance": round(float(value), 4)}
            for name, value in zip(FEATURE_ORDER, normalized)
        ],
    }


# --- Chatbot helpers -------------------------------------------------------

_EDUCATION_KEYWORDS = {
    "none": "No formal education", "nursery": "Nursery", "quaranic": "Quaranic / Integrated Quaranic",
    "religious": "Other religious education", "primary": "Primary", "adult education": "Adult education",
    "junior": "Junior secondary", "modern school": "Modern school", "senior": "Senior secondary",
    "secondary": "Senior secondary", "technical": "Secondary vocational / technical / commercial",
    "vocational": "Secondary vocational / technical / commercial", "teacher training": "Teacher training",
    "polytechnic": "Polytechnic / professional", "nce": "National Certificate of Education (NCE)",
    "degree": "1st Degree", "postgraduate": "Higher degree (postgraduate)", "higher degree": "Higher degree (postgraduate)",
}


def _parse_chat_prompt(text: str) -> FarmerProfile:
    lowered = text.lower()

    age_match = re.search(r"(\d{1,3})\s*[- ]?year", lowered)
    years_match = re.search(r"(\d{1,3})\s*years?\s+in\s+(?:the\s+)?community", lowered)

    found_age = bool(age_match)
    found_education = any(key in lowered for key in _EDUCATION_KEYWORDS)
    found_phone = "phone" in lowered
    found_sector = "rural" in lowered or "urban" in lowered
    found_woman = "woman" in lowered or "women" in lowered

    if not (found_age or found_education or found_phone or found_sector or found_woman):
        raise ValueError("No relevant farmer details found in query.")

    education_level = "Other"
    for key, label in _EDUCATION_KEYWORDS.items():
        if key in lowered:
            education_level = label
            break

    return FarmerProfile(
        age=int(age_match.group(1)) if age_match else 30,
        years_in_community=int(years_match.group(1)) if years_match else 5,
        education_level=education_level,
        phone_access=found_phone and "no phone" not in lowered,
        sector="urban" if "urban" in lowered else "rural",
        women_support_access=found_woman and ("support" in lowered or "access" in lowered),
    )


@app.post("/api/chatbot")
def chatbot(query: ChatbotQuery):
    try:
        profile = _parse_chat_prompt(query.prompt)
        model_key, model = _resolve_model(None)
        X = _encode_profile(profile)
        prediction = int(model.predict(X)[0])
        probability = float(model.predict_proba(X)[0][1]) if hasattr(model, "predict_proba") else None

        if prediction == 1:
            reply = f"This farmer is likely to be approved for a loan (confidence {probability:.0%})." if probability is not None else "This farmer is likely to be approved for a loan."
        else:
            reply = f"This farmer may be considered high risk for a loan (confidence {probability:.0%})." if probability is not None else "This farmer may be considered high risk for a loan."

        return {"reply": reply, "profile": profile.model_dump(), "prediction": prediction, "confidence": probability}
    except ValueError:
        return {
            "reply": "I'm not sure how to answer that. Try something like: "
                     "'Will a 40-year-old farmer in a rural area with secondary education get a loan?'",
            "prediction": None,
            "confidence": None,
        }
    except HTTPException:
        raise
    except Exception:
        return {"reply": "Sorry, I couldn't process that request.", "prediction": None, "confidence": None}

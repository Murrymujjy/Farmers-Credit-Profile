import { useEffect, useState } from "react";
import Icon from "../components/Icon";
import ScoreGauge from "../components/ScoreGauge";
import {
  fetchEducationLevels,
  fetchModels,
  predictFarmer,
  type FarmerProfileInput,
  type ModelInfo,
  type PredictResponse,
} from "../lib/api";

const STEPS = ["About you", "Education & access", "Community support", "Review"] as const;

const initialForm: FarmerProfileInput = {
  age: 30,
  years_in_community: 5,
  education_level: "",
  phone_access: true,
  sector: "rural",
  women_support_access: false,
};

export default function FarmerProfile() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FarmerProfileInput>(initialForm);
  const [educationLevels, setEducationLevels] = useState<string[]>([]);
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchEducationLevels()
      .then((levels) => {
        setEducationLevels(levels);
        setForm((f) => ({ ...f, education_level: f.education_level || levels[0] || "" }));
      })
      .catch(() => setEducationLevels([]));

    fetchModels()
      .then((res) => {
        setModels(res.models);
        setForm((f) => ({ ...f, model: f.model || res.default || undefined }));
      })
      .catch(() => setModels([]));
  }, []);

  const update = <K extends keyof FarmerProfileInput>(key: K, value: FarmerProfileInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const canProceed = () => {
    if (step === 0) return form.age > 0 && form.years_in_community >= 0;
    if (step === 1) return !!form.education_level;
    return true;
  };

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await predictFarmer(form);
      setResult(res);
    } catch {
      setError("We couldn't reach the scoring service. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const restart = () => {
    setResult(null);
    setStep(0);
  };

  if (result) {
    return (
      <div className="section max-w-3xl">
        <div className="card p-8 text-center">
          <span className={`chip ${result.approved ? "bg-forest-100 text-forest-800" : "bg-wheat-100 text-wheat-800"}`}>
            {result.approved ? "Likely approved" : "Higher risk"}
          </span>
          <h1 className="mt-4 text-3xl font-semibold text-forest-900">Your credit profile result</h1>
          <p className="mt-2 text-earth-700">
            Scored using the <strong>{models.find((m) => m.key === result.model)?.label ?? result.model}</strong> model.
          </p>

          <div className="mt-6 flex justify-center">
            <ScoreGauge value={Math.round((result.confidence ?? 0) * 100)} approved={result.approved} />
          </div>

          {result.approved ? (
            <p className="mt-2 flex items-center justify-center gap-2 font-medium text-forest-700">
              <Icon name="check" className="h-5 w-5" /> This farmer is likely to get a loan.
            </p>
          ) : (
            <p className="mt-2 flex items-center justify-center gap-2 font-medium text-wheat-700">
              <Icon name="warning" className="h-5 w-5" /> This farmer may be considered high risk.
            </p>
          )}

          <div className="mt-8 rounded-xl bg-sage-50 p-6 text-left">
            <h2 className="font-semibold text-forest-900">Tips to improve your score</h2>
            <ul className="mt-3 space-y-2 text-sm text-earth-700">
              {result.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <Icon name="leaf" className="mt-0.5 h-4 w-4 flex-shrink-0 text-forest-600" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={restart} className="btn-secondary">
              Try another profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section max-w-3xl">
      <div className="mb-8 text-center">
        <span className="chip">Farmer Credit Profile</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Check your loan eligibility</h1>
        <p className="mt-2 text-earth-700">Answer a few quick questions to get an instant, model-backed estimate.</p>
      </div>

      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                  i <= step ? "bg-forest-700 text-cream-50" : "bg-sage-100 text-sage-600"
                }`}
              >
                {i < step ? <Icon name="check" className="h-4 w-4" /> : i + 1}
              </div>
              <span className="hidden text-xs text-earth-600 sm:block">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 ${i < step ? "bg-forest-700" : "bg-sage-200"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card p-8">
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-forest-900">Age: {form.age}</label>
              <input
                type="range"
                min={16}
                max={90}
                value={form.age}
                onChange={(e) => update("age", Number(e.target.value))}
                className="mt-2 w-full accent-forest-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest-900">
                Years lived in this community: {form.years_in_community}
              </label>
              <input
                type="range"
                min={0}
                max={60}
                value={form.years_in_community}
                onChange={(e) => update("years_in_community", Number(e.target.value))}
                className="mt-2 w-full accent-forest-600"
              />
            </div>
            <div>
              <span className="block text-sm font-medium text-forest-900">Sector</span>
              <div className="mt-2 flex gap-3">
                {(["rural", "urban"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update("sector", s)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium capitalize transition ${
                      form.sector === s ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-forest-900">Highest level of education</label>
              <select
                value={form.education_level}
                onChange={(e) => update("education_level", e.target.value)}
                className="mt-2 w-full rounded-xl border border-sage-200 bg-cream-50 px-4 py-3 text-sm focus:border-forest-500 focus:outline-none"
              >
                {educationLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span className="block text-sm font-medium text-forest-900">Do you have access to a phone?</span>
              <div className="mt-2 flex gap-3">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    onClick={() => update("phone_access", v)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      form.phone_access === v ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
                    }`}
                  >
                    {v ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="block text-sm font-medium text-forest-900">
                Do you have access to a cooperative or women's support program?
              </span>
              <div className="mt-2 flex gap-3">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    onClick={() => update("women_support_access", v)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      form.women_support_access === v ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
                    }`}
                  >
                    {v ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div>
            {models.length > 0 && (
              <div>
                <span className="block text-sm font-medium text-forest-900">Prediction model</span>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {models.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      disabled={!m.available}
                      onClick={() => update("model", m.key)}
                      className={`rounded-xl border p-4 text-left text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        form.model === m.key ? "border-forest-700 bg-forest-700 text-cream-50" : "border-sage-200 text-earth-700 hover:bg-sage-50"
                      }`}
                    >
                      <span className="block font-semibold">{m.label}</span>
                      <span className={form.model === m.key ? "text-cream-100/85" : "text-earth-600"}>{m.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-semibold text-forest-900">Review your details</h2>
            <dl className="mt-4 divide-y divide-sage-200/70 text-sm">
              {[
                ["Age", form.age],
                ["Years in community", form.years_in_community],
                ["Sector", form.sector],
                ["Education level", form.education_level],
                ["Phone access", form.phone_access ? "Yes" : "No"],
                ["Cooperative / women's support", form.women_support_access ? "Yes" : "No"],
              ].map(([k, v]) => (
                <div key={k as string} className="flex justify-between py-2">
                  <dt className="text-earth-600">{k}</dt>
                  <dd className="font-medium capitalize text-forest-900">{String(v)}</dd>
                </div>
              ))}
            </dl>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </div>
        )}

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" disabled={!canProceed()} onClick={() => setStep((s) => s + 1)} className="btn-primary">
              Continue
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={loading} className="btn-primary">
              {loading ? "Scoring..." : "Get my score"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

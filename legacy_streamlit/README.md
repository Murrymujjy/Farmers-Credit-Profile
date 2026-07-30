# Legacy Streamlit app

This is the original Streamlit prototype, kept for reference. The live
product is now the React + FastAPI website in `../frontend` and
`../backend` — see the [root README](../README.md) for setup instructions.

To run this legacy version:

```bash
pip install -r requirements.txt
streamlit run appp.py
```

It expects the model `.pkl` files (now living in `../backend/app/models/`)
and `secrets.toml` (see `secrets.toml.example`) in the same directory.

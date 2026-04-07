# AI Service (FastAPI)

## Setup

- Copy `.env.example` to `.env`.
- Install dependencies: `pip install -r requirements.txt`
- Start: `uvicorn main:app --reload --port 8000`

## Endpoints

- `GET /health`
- `GET /recommend?pref=beach`
- `GET /recommend?imageUrl=https://...`
- `POST /refresh-embeddings`

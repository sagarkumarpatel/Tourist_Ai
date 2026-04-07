from typing import Dict, List

import os
import requests
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from utils.recommender import (
    build_place_embeddings,
    filter_by_pref,
    rank_by_image,
)

app = FastAPI(title="Tourism AI Service")

allow_origins = os.getenv("ALLOW_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PLACE_SERVICE_URL = os.getenv("PLACE_SERVICE_URL", "http://localhost:7000")

_embeddings: Dict[str, List[float]] = {}


def _get_places() -> List[Dict]:
    response = requests.get(f"{PLACE_SERVICE_URL}/places", timeout=10)
    response.raise_for_status()
    payload = response.json()
    return payload.get("places", [])


def _ensure_embeddings(places: List[Dict]) -> Dict[str, List[float]]:
    global _embeddings
    if _embeddings:
        return _embeddings
    _embeddings = build_place_embeddings(places)
    return _embeddings


@app.get("/health")
async def health():
    return {"status": "ok", "service": "ai-service"}


@app.get("/recommend")
async def recommend(
    pref: str = Query(default=""),
    imageUrl: str = Query(default=""),
):
    places = _get_places()
    filtered = filter_by_pref(pref, places)

    if imageUrl:
        embeddings = _ensure_embeddings(places)
        ranked = rank_by_image(imageUrl, filtered or places, embeddings)
        return {"pref": pref, "imageUrl": imageUrl, "recommendations": ranked}

    return {"pref": pref, "recommendations": filtered}


@app.post("/refresh-embeddings")
async def refresh_embeddings():
    global _embeddings
    places = _get_places()
    _embeddings = build_place_embeddings(places)
    return {"count": len(_embeddings), "status": "refreshed"}

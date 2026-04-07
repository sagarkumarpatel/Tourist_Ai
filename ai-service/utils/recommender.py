import io
import threading
from typing import Dict, List, Optional, Tuple

import numpy as np
import requests
import torch
from PIL import Image
from torchvision import models, transforms

_MODEL_LOCK = threading.Lock()
_MODEL = None
_TRANSFORM = transforms.Compose(
    [
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225],
        ),
    ]
)


def _get_model():
    global _MODEL
    if _MODEL is None:
        with _MODEL_LOCK:
            if _MODEL is None:
                model = models.mobilenet_v2(weights=models.MobileNet_V2_Weights.DEFAULT)
                model.classifier = torch.nn.Identity()
                model.eval()
                _MODEL = model
    return _MODEL


def _image_to_embedding(image: Image.Image) -> np.ndarray:
    model = _get_model()
    with torch.no_grad():
        tensor = _TRANSFORM(image).unsqueeze(0)
        embedding = model(tensor).squeeze(0).numpy()
        norm = np.linalg.norm(embedding)
        if norm == 0:
            return embedding
        return embedding / norm


def _fetch_image(url: str) -> Optional[Image.Image]:
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        return Image.open(io.BytesIO(response.content)).convert("RGB")
    except Exception:
        return None


def build_place_embeddings(places: List[Dict]) -> Dict[str, np.ndarray]:
    embeddings: Dict[str, np.ndarray] = {}
    for place in places:
        image_url = place.get("imageUrl") or place.get("imageURL")
        place_id = place.get("_id") or place.get("id") or place.get("name")
        if not image_url or not place_id:
            continue
        image = _fetch_image(image_url)
        if image is None:
            continue
        embeddings[str(place_id)] = _image_to_embedding(image)
    return embeddings


def rank_by_image(
    query_image_url: str,
    places: List[Dict],
    embeddings: Dict[str, np.ndarray],
    top_k: int = 6,
) -> List[Dict]:
    image = _fetch_image(query_image_url)
    if image is None:
        return []

    query_embedding = _image_to_embedding(image)
    scored: List[Tuple[float, Dict]] = []
    for place in places:
        place_id = str(place.get("_id") or place.get("id") or place.get("name"))
        place_embedding = embeddings.get(place_id)
        if place_embedding is None:
            continue
        similarity = float(np.dot(query_embedding, place_embedding))
        scored.append((similarity, place))

    scored.sort(key=lambda item: item[0], reverse=True)
    return [item[1] for item in scored[:top_k]]


def filter_by_pref(pref: str, places: List[Dict]) -> List[Dict]:
    if not pref:
        return places
    pref_lower = pref.lower()
    filtered = []
    for place in places:
        features = [feature.lower() for feature in place.get("features", [])]
        if pref_lower in features:
            filtered.append(place)
    return filtered

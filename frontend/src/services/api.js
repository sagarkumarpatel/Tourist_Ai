const apiGatewayUrl = import.meta.env.VITE_API_GATEWAY_URL || "http://localhost:5000";
const placeServiceUrl =
  import.meta.env.VITE_PLACE_SERVICE_URL || "http://localhost:7000";
const userServiceUrl =
  import.meta.env.VITE_USER_SERVICE_URL || "http://localhost:6001";

export async function fetchPlaces() {
  const response = await fetch(`${placeServiceUrl}/places`);
  if (!response.ok) {
    throw new Error("Failed to load places");
  }
  return response.json();
}

export async function fetchPlaceById(placeId) {
  const response = await fetch(`${placeServiceUrl}/places/${placeId}`);
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Failed to load place");
  }
  return response.json();
}

export async function searchPlaces(query) {
  const response = await fetch(
    `${placeServiceUrl}/places/search?q=${encodeURIComponent(query)}`
  );
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Search failed");
  }
  return response.json();
}

export async function fetchPlacesByVibe(vibe) {
  const response = await fetch(
    `${placeServiceUrl}/places/filter?vibe=${encodeURIComponent(vibe)}`
  );
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Failed to filter places");
  }
  return response.json();
}

export async function fetchRecommendations({ pref, imageUrl }) {
  const params = new URLSearchParams();
  if (pref) params.set("pref", pref);
  if (imageUrl) params.set("imageUrl", imageUrl);

  const response = await fetch(
    `${apiGatewayUrl}/api/recommend?${params.toString()}`
  );
  if (!response.ok) {
    throw new Error("Failed to load recommendations");
  }
  return response.json();
}

export async function fetchSimilarPlaces(placeId) {
  const response = await fetch(
    `${apiGatewayUrl}/api/recommend?placeId=${encodeURIComponent(placeId)}`
  );
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Failed to load similar places");
  }
  return response.json();
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem("tourism_token", token);
  } else {
    localStorage.removeItem("tourism_token");
  }
}

export function getAuthToken() {
  return localStorage.getItem("tourism_token");
}

export function setAuthUser(user) {
  if (user) {
    localStorage.setItem("tourism_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("tourism_user");
  }
}

export function getAuthUser() {
  const raw = localStorage.getItem("tourism_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

export async function signupUser({ name, email, password }) {
  const response = await fetch(`${userServiceUrl}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Signup failed");
  }
  return response.json();
}

export async function loginUser({ email, password }) {
  const response = await fetch(`${userServiceUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Login failed");
  }
  return response.json();
}

export async function googleLogin(credential, mode = "login") {
  const response = await fetch(`${userServiceUrl}/auth/google-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential, mode }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Google login failed");
  }
  return response.json();
}

export async function refreshUser(token) {
  const response = await fetch(`${userServiceUrl}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Failed to refresh user");
  }
  return response.json();
}

export async function uploadPlaceImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${placeServiceUrl}/places/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || "Upload failed");
  }

  return response.json();
}

export async function createPlace(payload) {
  const response = await fetch(`${placeServiceUrl}/places`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || "Failed to create place");
  }

  return response.json();
}

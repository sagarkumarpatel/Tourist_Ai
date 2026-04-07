import { Navigate, useLocation } from "react-router-dom";
import { getAuthToken } from "../services/api.js";

export default function RequireAuth({ children }) {
  const location = useLocation();
  const token = getAuthToken();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

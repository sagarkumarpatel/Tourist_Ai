import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { googleLogin, loginUser, setAuthToken, setAuthUser } from "../services/api.js";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/recommend";
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const data = await loginUser(form);
      setAuthToken(data.token);
      setAuthUser(data.user);
      setStatus({ type: "success", message: "Logged in successfully." });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setStatus({ type: "", message: "" });
      const data = await googleLogin(credentialResponse.credential, "login");
      setAuthToken(data.token);
      setAuthUser(data.user);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="section-title">Welcome back</div>
      <div className="auth-card">
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => {
          setStatus({ type: "error", message: "Google login failed" });
        }} />
        <div className="divider">or</div>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            className="input"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              name="password"
              className="input"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              className="toggle-button"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <div className="form-actions">
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
          <Link className="button secondary" to="/signup">
            Create account
          </Link>
        </div>
        <div className="auth-toggle">
          New here? <Link to="/signup">Create an account</Link>
        </div>
        {status.message ? (
          <div className={`status ${status.type === "success" ? "success" : ""}`}>
            {status.message}
          </div>
        ) : null}
      </form>
    </section>
  );
}

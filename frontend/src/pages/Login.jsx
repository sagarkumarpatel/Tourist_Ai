import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser, setAuthToken, setAuthUser } from "../services/api.js";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/recommend";
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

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

  return (
    <section>
      <div className="section-title">Welcome back</div>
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
          <input
            id="password"
            name="password"
            className="input"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-actions">
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
          <Link className="button secondary" to="/signup">
            Create account
          </Link>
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

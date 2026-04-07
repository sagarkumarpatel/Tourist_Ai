import { useState } from "react";
import { getAuthToken, getAuthUser, refreshUser, setAuthUser } from "../services/api.js";

export default function Profile() {
  const [user, setUser] = useState(getAuthUser());
  const [status, setStatus] = useState("");

  const handleRefresh = async () => {
    try {
      setStatus("");
      const token = getAuthToken();
      const data = await refreshUser(token);
      setAuthUser(data.user);
      setUser(data.user);
      setStatus("Profile refreshed.");
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <section>
      <div className="section-title">Your profile</div>
      <div className="form-card">
        <div className="form-row">
          <strong>Name</strong>
          <div>{user?.name || "-"}</div>
        </div>
        <div className="form-row">
          <strong>Email</strong>
          <div>{user?.email || "-"}</div>
        </div>
        <div className="form-actions">
          <button className="button" type="button" onClick={handleRefresh}>
            Refresh profile
          </button>
        </div>
        {status ? <div className="status success">{status}</div> : null}
      </div>
    </section>
  );
}

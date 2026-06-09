import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      navigate("/signup");
    }
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="phone-container">
      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-content">

        <div className="profile-top">
          <div className="profile-avatar">
            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
              className="profile-image"
            />
            <button type="button" className="profile-camera-btn" aria-label="Change profile photo">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
                <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
              </svg>
            </button>
          </div>

          <div className="profile-info">
            <h3>{user.fullName}</h3>
            <p>{user.email}</p>
          </div>
        </div>

        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        <div className="profile-details">
          <div className="profile-detail-row">
            <span className="profile-detail-label">Phone</span>
            <span className="profile-detail-value">{user.phone}</span>
          </div>
          {user.company && (
            <div className="profile-detail-row">
              <span className="profile-detail-label">Company</span>
              <span className="profile-detail-value">{user.company}</span>
            </div>
          )}
          <div className="profile-detail-row">
            <span className="profile-detail-label">Agency</span>
            <span className="profile-detail-value">{user.agency}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;
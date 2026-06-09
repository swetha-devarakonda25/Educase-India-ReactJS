import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (
      fullName.trim() === "" ||
      phone.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      agency === ""
    ) {
      setError("Please fill all required fields");
      return;
    }

    const userData = {
      fullName,
      phone,
      email,
      company,
      agency,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    setError("");
    navigate("/profile");
  };

  return (
    <div className="phone-container">
      <div className="signup-container">
        <h1>Create your PopX account</h1>

        <input
          type="text"
          placeholder="Full Name *"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <div className="radio-group">
          <p>Are you an Agency? *</p>

          <div className="radio-options">
            <label>
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={agency === "Yes"}
                onChange={(e) => setAgency(e.target.value)}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
                value="No"
                checked={agency === "No"}
                onChange={(e) => setAgency(e.target.value)}
              />
              No
            </label>
          </div>
        </div>

        {error && (
          <p
            style={{
              color: "red",
              marginTop: "10px",
              marginBottom: "10px",
              fontSize: "14px",
            }}
          >
            {error}
          </p>
        )}

        <button
          className="create-btn"
          onClick={handleSignup}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;
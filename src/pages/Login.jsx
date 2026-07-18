import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/login.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    if (
      email === "admin@example.com" &&
      password === "admin123"
    ) {
      login();
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-logo">
          🍽️
        </div>

        <h1 className="login-title">
          Party Menu
        </h1>

        <p className="login-subtitle">
          Sign in to explore our delicious menu
        </p>

        <form onSubmit={handleLogin}>
            {error && (
            <div className="error-box">
              {error}
            </div>
          )}


          <label>Email</label>

          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />
          <button type="submit">
            Sign In
          </button>

        </form>

      </div>
    </div>
  );
}
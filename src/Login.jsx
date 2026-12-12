

import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const API = "https://testatlas-xu1.onrender.com";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/login`, {
        email,
        password
      });

      const data = response.data;

      const token =
        data.token || data.accessToken || data.user?.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      setMessage(data.message || "Login successful!");

      setPassword("");

    } catch (error) {
      console.log("Login Error:", error.response?.data || error);

      setMessage(
        error.response?.data?.message || "Login failed. Check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="login-brand">
          <span>✦</span> Nutrify
        </div>

        <div className="login-welcome">
          <span className="login-tag">WELCOME TO NUTRIFY</span>

          <h1>
            Your Health.
            <br />
            Your <span>Journey.</span>
          </h1>

          <p>
            Take control of your nutrition, track your meals,
            and build healthier habits every day.
          </p>

          <div className="login-benefits">
            <div>✓ Track your daily nutrition</div>
            <div>✓ Discover healthy food choices</div>
            <div>✓ Build better eating habits</div>
          </div>
        </div>

        <div className="login-footer">
          HEALTHY LIVING STARTS HERE
        </div>
      </div>

      <div className="login-right">

        <div className="login-box">

          <div className="login-icon">🥗</div>

          <span className="login-tag">YOUR ACCOUNT</span>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Login to continue your health journey.
          </p>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="login-password">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Account →"}
            </button>

          </form>

          {message && (
            <p className="login-message">{message}</p>
          )}

          <div className="login-bottom">
            Eat healthy. Live better. <span>♥</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;

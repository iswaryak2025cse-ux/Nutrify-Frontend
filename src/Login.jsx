
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import "./Login.css";

const API = "https://testatlas-xu1i.onrender.com";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Minimum 8 characters required"),
});

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  async function loginUser(userCred) {
    try {
      const response = await axios.post(
        `${API}/login`,
        userCred
      );

      const token = response.data.Token || response.data.token;

      if (!token) {
        alert(response.data.message || "Login failed!");
        return;
      }

      localStorage.setItem("token", token);

      alert("Login Successful!");
      window.location.reload();

    } catch (error) {
      console.log("Login Error:", error.response?.data || error);
      alert(
        error.response?.data?.message || "Unable to connect to server"
      );
    }
  }

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="login-brand">
          <h1>Nutrify<span>.</span></h1>
          <p>Eat Healthy. Live Better.</p>
        </div>

        <div className="login-welcome">
          <h2>Your Healthier<br />Lifestyle Starts Here.</h2>
          <p>
            Discover nutritious foods and make
            every meal count with Nutrify.
          </p>
        </div>

        <div className="login-bottom">
          Fresh Food. Better You.
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">
            Login to continue your healthy journey.
          </p>

          <form onSubmit={handleSubmit(loginUser)}>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
            />
            {errors.email && (
              <p className="login-error">
                {errors.email.message}
              </p>
            )}

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
            />
            {errors.password && (
              <p className="login-error">
                {errors.password.message}
              </p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login Now"}
            </button>

          </form>

          <p className="login-footer">
            Welcome to Nutrify – Your Nutrition Partner
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;

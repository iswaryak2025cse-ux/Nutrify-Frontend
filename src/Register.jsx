
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import "./Register.css";

const API = "https://testatlas-xu1i.onrender.com";

const schema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email"),
  Age: z.coerce.number().min(16, "Age must be at least 16"),
  password: z.string().min(8, "Password must contain at least 8 characters"),
  height: z.coerce.number().min(1, "Enter your height"),
  weight: z.coerce.number().min(1, "Enter your weight"),
});

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  async function registerUser(data) {
    try {
      const userData = {
        ...data,
        role: "user",
      };

      const response = await axios.post(
        `${API}/register`,
        userData
      );

      console.log("Backend Response:", response.data);

      alert(response.data.message || "Registration Successful!");

    } catch (error) {
      console.log("Register Error:", error.response?.data || error);

      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration Failed. Check console."
      );
    }
  }

  return (
    <div className="register-page">
      <div className="register-left">
        <div className="register-brand">
          <h1>Nutrify<span>.</span></h1>
          <p>Eat Healthy. Live Better.</p>
        </div>

        <div className="register-welcome">
          <h2>Start Your<br />Healthy Journey Today!</h2>
          <p>
            Create your Nutrify account and explore
            a healthier way of living.
          </p>
        </div>

        <div className="register-bottom">
          Your Health. Your Choice. Your Nutrify.
        </div>
      </div>

      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>

          <p className="register-subtitle">
            Join Nutrify and take care of your health.
          </p>

          <form onSubmit={handleSubmit(registerUser)}>
            <div className="register-field">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" {...register("name")} />
              <p className="register-error">{errors.name?.message}</p>
            </div>

            <div className="register-field">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" {...register("email")} />
              <p className="register-error">{errors.email?.message}</p>
            </div>

            <div className="register-field">
              <label>Age</label>
              <input type="number" placeholder="Enter your age" {...register("Age")} />
              <p className="register-error">{errors.Age?.message}</p>
            </div>

            <div className="register-field">
              <label>Password</label>
              <input type="password" placeholder="Create a password" {...register("password")} />
              <p className="register-error">{errors.password?.message}</p>
            </div>

            <div className="register-row">
              <div className="register-field">
                <label>Height (cm)</label>
                <input type="number" placeholder="Height" {...register("height")} />
                <p className="register-error">{errors.height?.message}</p>
              </div>

              <div className="register-field">
                <label>Weight (kg)</label>
                <input type="number" placeholder="Weight" {...register("weight")} />
                <p className="register-error">{errors.weight?.message}</p>
              </div>
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="register-footer">
            Welcome to Nutrify – Your Nutrition Partner
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;

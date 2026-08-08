import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
  if (password !== confirmPassword) {
    return alert("Passwords do not match");
  }

  try {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    localStorage.setItem("token", data.token);

    alert(data.message);

    navigate("/dashboard");
  } catch (error) {
    alert(
      error.response?.data?.message || "Registration failed"
    );
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Join our AI Blogging Platform
        </p>

        {/* Name */}

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-indigo-600"
          />
        </div>

        {/* Email */}

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-indigo-600"
          />
        </div>

        {/* Password */}

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-indigo-600"
          />
        </div>

        {/* Confirm Password */}

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-indigo-600"
          />
        </div>

        {/* Register Button */}

        <button onClick={handleRegister} className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition">
          Register
        </button>

        {/* Login Link */}

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;
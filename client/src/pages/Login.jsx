import api from "../api/axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    alert(data.message);

       if (data.user.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/user-dashboard");
    }
  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">

      <form
  onSubmit={handleLogin}
  className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
>

        <h1 className="text-4xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to continue
        </p>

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

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-indigo-600"
          />
        </div>

        {/* Remember Me */}

        <div className="flex justify-between items-center mb-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember Me
          </label>

          <button className="text-indigo-600 hover:underline">
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}

              <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
                >
                  Login
              </button>

        {/* Register */}

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-600 hover:underline">
          
          <span className="text-indigo-600 cursor-pointer hover:underline">
            Register
          </span>
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;
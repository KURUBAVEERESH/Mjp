import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // 👈 import Link
import Navbar from "./Navbar";
import Welcome from "./Welcome";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      if (remember) {
        localStorage.setItem("isLoggedIn", "true");
      } else {
        sessionStorage.setItem("isLoggedIn", "true");
      }
      navigate("/dashboard");
    } else {
      alert(
        "Invalid credentials! Please register first or check email/password."
      );
    }
  };

  return (
    <>
      <Navbar></Navbar>
      <Welcome></Welcome>
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-96 mx-auto mt-20 text-white">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded bg-gray-700 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded bg-gray-700 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember Me</span>
          </label>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded text-white font-semibold"
          >
            Login
          </button>
        </form>

        {/* 👇 Register link here */}
        <p className="text-center text-gray-400 mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </>
  );
}

export default Login;

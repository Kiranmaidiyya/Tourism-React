import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { CREDENTIALS } from "../data/credentials";

export default function Login({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleAuth = () => {
    if (!email || !password || (!isLogin && !name)) {
      alert("Please fill in all fields");
      return;
    }

    if (isLogin) {
      if (email === CREDENTIALS.email && password === CREDENTIALS.password) {
        setUser({
          name: "Shaik Afroz", // Set specific name for the founder
          email: email,
        });
        navigate("/");
      } else {
        alert("Invalid credentials! Access denied.");
      }
    } else {
      // Sign Up Logic (Simulation)
      setUser({
        name: name,
        email: email,
      });
      navigate("/");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-background p-6">
      <div className="bg-white p-8 rounded-xl shadow-custom w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <div className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
            />
          </div>

          <button
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-md transition-all mt-6 transform active:scale-95"
            onClick={handleAuth}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <div className="text-center mt-4 text-sm text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline font-medium"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
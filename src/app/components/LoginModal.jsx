"use client";
import { useState } from "react";

export default function AuthModal({ isOpen, onClose }) {
  const [role, setRole] = useState("student"); // student | parent | tutor
  const [isRegister, setIsRegister] = useState(false);

  if (!isOpen) return null;

  return (
<div className="fixed inset-0 z-50 bg-white/10 backdrop-blur-sm flex justify-center items-center">
      <div className="bg-white w-full max-w-md rounded-md shadow-lg p-6 relative">
        <button onClick={onClose} className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-lg">×</button>

        {/* Role Tabs */}
        <div className="flex justify-between mb-6">
          {["student", "parent", "tutor"].map((r) => (
            <button
              key={r}
              className={`flex-1 py-2 font-medium border-b-2 ${
                role === r ? "border-emerald-500 text-emerald-600" : "border-transparent text-gray-500"
              }`}
              onClick={() => setRole(r)}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <h2 className="text-xl font-semibold text-center mb-4">
          {isRegister ? "Register" : "Login"} as {role}
        </h2>

        <form className="space-y-4">
          {isRegister && (
            <input type="text" placeholder="Full Name" className="w-full border px-4 py-2 rounded" />
          )}
          <input type="email" placeholder="Email" className="w-full border px-4 py-2 rounded" />
          <input type="password" placeholder="Password" className="w-full border px-4 py-2 rounded" />

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded"
          >
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="text-sm text-center mt-4">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button onClick={() => setIsRegister(!isRegister)} className="text-emerald-600 font-medium hover:underline">
            {isRegister ? "Login here" : "Register here"}
          </button>
        </div>
      </div>
    </div>
  );
}

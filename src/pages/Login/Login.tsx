import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";

export function Login({ setRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
      localStorage.setItem("role", "admin");
      setRole("admin");   // <<< UI darhol yangilanadi
      navigate("/");
      return;
    }

    if (username === "doctor" && password === "doctor") {
      localStorage.setItem("role", "doctor");
      setRole("doctor");  // <<< UI darhol yangilanadi
      navigate("/");
      return;
    }

    alert("Wrong credentials! Try admin/admin or doctor/doctor");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg mb-4">
              <span className="text-white text-3xl">🏥</span>
            </div>
            <h1 className="text-blue-900 text-2xl mb-2">MediCare Hospital</h1>
            <p className="text-blue-600 text-sm">
              Healthcare Management System
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-700">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-6 rounded-lg shadow-md"
            >
              Login
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Secure healthcare management portal</p>
          </div>
        </div>
      </div>
    </div>
  );
}

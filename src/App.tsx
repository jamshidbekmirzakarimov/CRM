import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import { Partners } from "./pages/Partners/Partners";
import { Referrals } from "./pages/Referrals/Referrals";
import Settings from "./pages/Settings/Settings";
import { Patient } from "./pages/Patient/Patient";
import { Login } from "./pages/Login/Login";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { PartDetail } from "./pages/PartDetail/PartDetail";

const App = () => {
  // null → user yo‘q
  // undefined → hali role o‘qilmagan
  const [role, setRole] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");

    if (storedRole) {
      setRole(storedRole);
    } else {
      setRole(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole(null);
  };

  return (
    <Routes>
      {/* Login sahifasi */}
      <Route path="/login" element={<Login setRole={setRole} />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute role={role}>
            <Layout role={role} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        <Route
          path="/partners"
          element={role === "admin" ? <Partners /> : <Patient />}
        />
        
        <Route path="/partners/:id" element={<PartDetail />} />
        <Route path="/referrals" element={<Referrals />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default App;

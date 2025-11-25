import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { loadSession } from "./redux/actions/authActions";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import RewardsPage from "./pages/RewardsPage";

export default function App() {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.auth )

  useEffect(() => {
    dispatch(loadSession());
  }, [dispatch]);

  return (
    <BrowserRouter>
      {token && <Navbar />}
        <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rewards"
          element={
            <ProtectedRoute>
              <RewardsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
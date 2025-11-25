import { Navigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

export default function ProtectedRoute({ children }) {
  const { user, token, hydrated } = useAppSelector((s) => s.auth);

  if (!hydrated) return null;
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

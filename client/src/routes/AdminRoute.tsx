import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import type { JSX } from "react";

export const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuthContext();

  if (!user) return <Navigate to="/" replace />;

  if (user.role !== "admin") return <Navigate to="/hub" replace />;

  return children;
};

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/authContextDef";
import { LoadingState } from "../LoadingState";

export default function AdminGuard() {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen theme-bg flex items-center justify-center">
        <LoadingState label="Verifying admin session..." />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

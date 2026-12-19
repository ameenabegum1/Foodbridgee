import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ allowedRole, children }) {
  const location = useLocation();
  const token = localStorage.getItem("token");

  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (!token || !user || typeof user !== "object" || !user.role) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user.role !== allowedRole) {
    if (user.role === "restaurant" || user.role === "ngo") {
      return <Navigate to={`/${user.role}-dashboard`} replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;

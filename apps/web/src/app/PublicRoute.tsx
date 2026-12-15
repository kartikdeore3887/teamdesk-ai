
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.js";
import GlobalLoader from "../components/common/GlobalLoader";

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <GlobalLoader message="Checking your session..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;

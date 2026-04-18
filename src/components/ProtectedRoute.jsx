import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/" />; // ❌ login இல்லனா redirect
  }

  return children; // ✅ allow access
}

export default ProtectedRoute;
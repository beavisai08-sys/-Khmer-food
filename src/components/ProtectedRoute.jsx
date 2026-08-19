import {
  Navigate,
  useLocation,
} from "react-router-dom";

function ProtectedRoute({ children }) {

  // Get current user from localStorage
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // Get current URL
  const location = useLocation();

  // If user is NOT logged in
  if (!currentUser) {

    return (
      <Navigate
        to="/login"
        state={{
          from: location,
        }}
        replace
      />
    );
  }

  // If user is logged in
  return children;
}

export default ProtectedRoute;
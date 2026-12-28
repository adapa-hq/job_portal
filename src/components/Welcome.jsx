import { Navigate, useNavigate } from "react-router-dom";

// Temporary page to show that login worked
export default function Welcome() {
  const navigate = useNavigate();

  if (!sessionStorage.getItem("token")) return <Navigate to="/login" replace />;

  function handleLogout() {
    sessionStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  return (
    <section className="card">
      <h1>Login successful</h1>
      <p className="message success">Your mobile number is verified.</p>
      <button type="button" onClick={handleLogout}>Log out</button>
    </section>
  );
}

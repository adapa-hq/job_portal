import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/Login.jsx";
import OtpVerification from "./components/OtpVerification.jsx";
import Welcome from "./components/Welcome.jsx";

export default function App() {
  return (
    <main className="page">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<OtpVerification />} />
        <Route path="/welcome" element={<Welcome />} />
        {/* Developer 2: add your /register route here */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </main>
  );
}

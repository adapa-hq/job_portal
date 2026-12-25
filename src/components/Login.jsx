import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp } from "../services/authService.js";

// Assumes Indian mobile numbers: 10 digits, starting with 6-9
const MOBILE_PATTERN = /^[6-9]\d{9}$/;

export default function Login() {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    // keep digits only, maximum 10
    setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!MOBILE_PATTERN.test(mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setLoading(true);
    try {
      await sendOtp(mobile);
      navigate("/verify-otp", { state: { mobile } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <h1>Candidate Login</h1>
      <p className="hint">We will send a one-time password to your registered mobile number.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="mobile">Mobile number</label>
        <div className="phone">
          <span>+91</span>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit number"
            value={mobile}
            onChange={handleChange}
            aria-invalid={Boolean(error)}
            autoFocus
          />
        </div>

        {error && <p className="message error" role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>
      </form>
    </section>
  );
}

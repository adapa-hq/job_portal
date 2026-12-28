import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../services/authService.js";

const OTP_LENGTH = 6; // confirm with Developer 4
const RESEND_SECONDS = 30; // confirm with Developer 4

export default function OtpVerification() {
  const mobile = useLocation().state?.mobile;
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  // countdown before "Resend OTP" becomes active
  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  // opened directly without a mobile number
  if (!mobile) return <Navigate to="/login" replace />;

  function handleChange(event) {
    setOtp(event.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH));
    setError("");
    setSuccess("");
  }

  async function handleVerify(event) {
    event.preventDefault();
    if (otp.length !== OTP_LENGTH) {
      setError(`Enter the ${OTP_LENGTH}-digit OTP.`);
      return;
    }
    setVerifying(true);
    setSuccess("");
    try {
      const data = await verifyOtp(mobile, otp);
      sessionStorage.setItem("token", data.token);
      navigate("/welcome", { replace: true });
    } catch (err) {
      setError(err.message);
      setVerifying(false);
    }
  }

  async function handleResend() {
    setResending(true);
    setError("");
    setSuccess("");
    try {
      await sendOtp(mobile);
      setOtp("");
      setSuccess("A new OTP has been sent.");
      setSecondsLeft(RESEND_SECONDS);
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  }

  return (
    <section className="card">
      <h1>Verify OTP</h1>
      <p className="hint">
        Enter the {OTP_LENGTH}-digit code sent to +91 ******{mobile.slice(-4)}
      </p>

      <form onSubmit={handleVerify} noValidate>
        <label htmlFor="otp">One-time password</label>
        <input
          id="otp"
          className="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={otp}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          autoFocus
        />

        {error && <p className="message error" role="alert">{error}</p>}
        {success && <p className="message success" role="status">{success}</p>}

        <button type="submit" disabled={verifying}>
          {verifying ? "Verifying..." : "Verify OTP"}
        </button>
      </form>

      <div className="links">
        <button
          type="button"
          className="link"
          onClick={handleResend}
          disabled={secondsLeft > 0 || resending}
        >
          {resending ? "Sending..." : secondsLeft > 0 ? `Resend OTP in ${secondsLeft}s` : "Resend OTP"}
        </button>
        <Link to="/login">Change number</Link>
      </div>
    </section>
  );
}

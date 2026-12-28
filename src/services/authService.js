import { mockSendOtp, mockVerifyOtp } from "./mockAuth.js";

// The mock can never run in a production build
const USE_MOCK = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === "true";

async function post(url, body) {
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }
  return data;
}

export function sendOtp(mobile) {
  return USE_MOCK ? mockSendOtp(mobile) : post("/api/auth/send-otp", { mobile });
}

export function verifyOtp(mobile, otp) {
  return USE_MOCK ? mockVerifyOtp(mobile, otp) : post("/api/auth/verify-otp", { mobile, otp });
}

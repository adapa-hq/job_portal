// Development-only fake backend. The OTP is printed in the browser console.
const wait = () => new Promise((resolve) => setTimeout(resolve, 700));
let current = null;

export async function mockSendOtp(mobile) {
  await wait();
  if (mobile.endsWith("0000")) throw new Error("This mobile number is not registered.");
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  current = { mobile, otp, expiresAt: Date.now() + 5 * 60 * 1000, attempts: 0 };
  console.log(`[MOCK] OTP for ${mobile}: ${otp}`);
  return { message: "OTP sent" };
}

export async function mockVerifyOtp(mobile, otp) {
  await wait();
  if (!current || current.mobile !== mobile || Date.now() > current.expiresAt) {
    throw new Error("OTP expired. Please resend.");
  }
  if (current.attempts >= 3) throw new Error("Too many attempts. Please resend the OTP.");
  if (current.otp !== otp) {
    current.attempts += 1;
    throw new Error("Incorrect OTP.");
  }
  current = null;
  return { token: "mock-token" };
}

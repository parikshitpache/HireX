import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendOTP, clearAllUserErrors } from "../store/slices/userSlice";
import { toast } from "react-toastify";

const OTPTest = () => {
  const [email, setEmail] = useState("");
  const { otpLoading, otpSent, error, message } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter an email");
      return;
    }
    dispatch(sendOTP(email));
  };

  React.useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAllUserErrors());
    }
    if (otpSent && message) {
      toast.success(message);
    }
  }, [error, otpSent, message, dispatch]);

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h3>Test OTP Functionality</h3>
      <form onSubmit={handleSendOTP}>
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              marginTop: "5px"
            }}
          />
        </div>
        <button
          type="submit"
          disabled={otpLoading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#dfdf07",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {otpLoading ? "Sending OTP..." : "Send OTP"}
        </button>
      </form>
      {otpSent && (
        <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#f0f8ff", borderRadius: "4px" }}>
          <p>✅ OTP sent successfully to {email}</p>
          <p>Check your email for the 6-digit verification code.</p>
        </div>
      )}
    </div>
  );
};

export default OTPTest;
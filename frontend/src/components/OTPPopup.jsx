import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { verifyOTPAndRegister, clearAllUserErrors, sendOTP } from "../store/slices/userSlice";
import { toast } from "react-toastify";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLock2Fill } from "react-icons/ri";

const OTPPopup = ({ 
  isOpen, 
  onClose, 
  email, 
  registrationData, 
  onSuccess 
}) => {
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds

  const { loading, error, message, isAuthenticated, otpLoading } = useSelector(
    (state) => state.user
  );
  const dispatch = useDispatch();

  // Timer countdown
  useEffect(() => {
    if (!isOpen || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, timeLeft]);

  // Handle successful registration
  useEffect(() => {
    if (isAuthenticated && message) {
      toast.success(message);
      onSuccess();
      onClose();
    }
  }, [isAuthenticated, message, onSuccess, onClose]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAllUserErrors());
    }
  }, [error, dispatch]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    // Clone the existing FormData and add OTP
    const verificationData = new FormData();
    
    // Copy all existing form data
    for (let [key, value] of registrationData.entries()) {
      verificationData.append(key, value);
    }
    
    // Add OTP
    verificationData.append("otp", otp);

    dispatch(verifyOTPAndRegister(verificationData));
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    try {
      await dispatch(sendOTP(email));
      setTimeLeft(600);
      setOtp("");
    } catch (error) {
      toast.error("Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="otp-popup-overlay">
      <div className="otp-popup">
        <div className="otp-popup-header">
          <h3>Verify Your Email</h3>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        
        <div className="otp-popup-content">
          <div className="email-info">
            <MdOutlineMailOutline className="email-icon" />
            <p>We've sent a 6-digit verification code to:</p>
            <strong>{email}</strong>
          </div>

          <form onSubmit={handleVerifyOTP}>
            <div className="otp-input-container">
              <label>Enter OTP</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setOtp(value);
                  }}
                  maxLength={6}
                  className="otp-input"
                />
                <RiLock2Fill className="input-icon" />
              </div>
            </div>

            <div className="timer-container">
              {timeLeft > 0 ? (
                <p className="timer">
                  Time remaining: <span>{formatTime(timeLeft)}</span>
                </p>
              ) : (
                <p className="timer expired">OTP expired</p>
              )}
            </div>

            <div className="otp-actions">
              <button 
                type="submit" 
                disabled={loading || timeLeft <= 0 || otp.length !== 6}
                className="verify-btn"
              >
                {loading ? "Verifying..." : "Verify & Register"}
              </button>
            </div>
          </form>   
        </div>
      </div>
    </div>
  );
};

export default OTPPopup;
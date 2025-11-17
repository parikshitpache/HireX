import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { verifyOTP, clearOTPState } from '../store/slices/userSlice';
import { toast } from 'react-toastify';
import '../styles/OTPVerificationPopup.css';

const OTPVerificationPopup = ({ onClose }) => {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(600); // 10 minutes in seconds
  const dispatch = useDispatch();
  const { loading, error, tempUserData } = useSelector((state) => state.user);

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Handle OTP verification
  const handleVerify = (e) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Please enter the OTP');
      return;
    }
    
    if (otp.length !== 6) {
      toast.error('OTP must be 6 digits');
      return;
    }
    
    dispatch(verifyOTP({ 
      email: tempUserData.email, 
      otp 
    }));
  };

  // Handle close
  const handleClose = () => {
    dispatch(clearOTPState());
    onClose();
  };

  return (
    <div className="otp-popup-overlay">
      <div className="otp-popup-container">
        <div className="otp-popup-header">
          <h3>Email Verification</h3>
          <button className="otp-close-btn" onClick={handleClose}>×</button>
        </div>
        <div className="otp-popup-content">
          <p>We've sent a verification code to your email address. Please enter the code below to verify your account.</p>
          <div className="otp-timer">Time remaining: {formatTime(timer)}</div>
          <form onSubmit={handleVerify}>
            <div className="otp-input-container">
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
              />
            </div>
            <button 
              type="submit" 
              className="otp-verify-btn"
              disabled={loading || timer === 0}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>
          {timer === 0 && (
            <div className="otp-expired">
              <p>OTP has expired. Please close this popup and try again.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OTPVerificationPopup;
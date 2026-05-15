import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaKey, FaSave, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../../../config/axios.config';
import { logout } from '../../../redux/slices/authSlice';
import './UserResetPassword.css';

const UserResetPassword = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Password reset state
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);

  // Handle password field changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle reset password submission
  const handleResetPassword = async () => {
    // Validation
    if (!passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setResettingPassword(true);
    try {
      const resetPayload = {
        phone: user?.phone,
        newPassword: passwordData.newPassword
      };

      const response = await api.post('/auth/reset-password', resetPayload);
      
      toast.success('Password reset successfully!');
      setPasswordData({
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
      
      // Logout user and redirect to login
      dispatch(logout());
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      console.error('Error resetting password:', error);
      const errorMsg = error.response?.data?.message || 'Failed to reset password';
      toast.error(errorMsg);
    } finally {
      setResettingPassword(false);
    }
  };

  // Handle cancel
  const handleCancelPasswordReset = () => {
    setPasswordData({
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordForm(false);
  };

  return (
    <div className="user-reset-password-container">
      <div className="reset-password-card">
        <div className="password-header">
          <FaLock className="password-icon" />
          <h3>Reset Your Password</h3>
          <p>Update your password to keep your account secure</p>
        </div>

        {!showPasswordForm ? (
          <button
            className="reset-password-btn"
            onClick={() => setShowPasswordForm(true)}
          >
            <FaKey /> Change Password
          </button>
        ) : (
          <form className="password-form" onSubmit={(e) => { e.preventDefault(); handleResetPassword(); }}>
            <div className="form-group">
              <label htmlFor="resetPhone">Mobile Number *</label>
              <input
                id="resetPhone"
                type="tel"
                value={user?.phone || ''}
                className="form-control"
                placeholder="Your phone number"
                readOnly
                disabled
              />
              <small className="form-text">Your registered phone number</small>
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password *</label>
              <input
                id="newPassword"
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="form-control"
                placeholder="Enter new password (min 6 characters)"
                required
              />
              <small className="form-text">Password must be at least 6 characters</small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="form-control"
                placeholder="Confirm your new password"
                required
              />
            </div>

            <div className="password-actions">
              <button
                type="submit"
                className="save-btn"
                disabled={resettingPassword}
              >
                <FaSave /> {resettingPassword ? 'Resetting...' : 'Reset Password'}
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancelPasswordReset}
                disabled={resettingPassword}
              >
                <FaTimes /> Cancel
              </button>
            </div>
          </form>
        )}

        <div className="password-info">
          <h4>Password Requirements</h4>
          <ul>
            <li>✓ Minimum 6 characters</li>
            <li>✓ Passwords must match</li>
            <li>✓ Password will be updated immediately</li>
            <li>✓ You'll need to login again with new password</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserResetPassword;

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaUser, FaPhone, FaMapMarkerAlt, FaEnvelope, FaEdit, FaSave, FaTimes, FaLock, FaKey } from 'react-icons/fa';
import { Tab, Tabs } from 'react-bootstrap';
import api from '../../../config/axios.config';
import { toast } from 'react-toastify';
import './ProfileDetails.css';

const ProfileDetails = () => {
  const { user } = useSelector((state) => state.auth);
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    dateOfBirth: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [citizenId, setCitizenId] = useState(null);
  
  // Password reset state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  // Fetch citizen profile on component load
  useEffect(() => {
    const initProfile = async () => {
      try {
        let id = localStorage.getItem('citizenId');
        if (!id && user?.id) {
          id = user.id;
          localStorage.setItem('citizenId', id);
        }
        
        if (id) {
          setCitizenId(id);
          await fetchProfile(id);
        }
      } catch (error) {
        console.error('Error initializing profile:', error);
      }
    };
    initProfile();
  }, [user]);

  const fetchProfile = async (id) => {
    if (!id) return;
    
    setLoading(true);
    try {
      const response = await api.get(`/citizen/${id}`);
      if (response.data) {
        setProfile({
          name: response.data.name || '',
          phone: response.data.phone || user?.phone || '',
          email: response.data.email || '',
          address: response.data.address || '',
          city: response.data.city || '',
          state: response.data.state || '',
          zipCode: response.data.zipCode || '',
          dateOfBirth: response.data.dateOfBirth || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Set default values from user data if API fails
      setProfile({
        name: user?.name || '',
        phone: user?.phone || '',
        email: user?.email || '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        dateOfBirth: ''
      });
      toast.warning('Using cached profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    if (!profile.name || !profile.phone) {
      toast.error('Name and phone are required');
      return;
    }

    setSaving(true);
    try {
      const updateData = {
        name: profile.name,
        phone: profile.phone,
        email: profile.email,
        address: profile.address,
        city: profile.city,
        state: profile.state,
        zipCode: profile.zipCode,
        dateOfBirth: profile.dateOfBirth
      };

      const response = await api.put(
        `/citizen/${citizenId}`,
        updateData
      );

      if (response.data) {
        toast.success('Profile updated successfully!');
        setEditMode(false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      const errorMsg = error.response?.data?.message || 'Failed to save profile';
      toast.error(errorMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    fetchProfile(citizenId);
  };

  // Password Reset Handlers
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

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
        phone: profile.phone,
        newPassword: passwordData.newPassword
      };

      const response = await api.post('/auth/reset-password', resetPayload);
      
      toast.success('Password reset successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
    } catch (error) {
      console.error('Error resetting password:', error);
      const errorMsg = error.response?.data?.message || 'Failed to reset password';
      toast.error(errorMsg);
    } finally {
      setResettingPassword(false);
    }
  };

  const handleCancelPasswordReset = () => {
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordForm(false);
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-details-container">
      <div className="profile-header">
        <div className="profile-icon">
          <FaUser />
        </div>
        <div className="profile-title">
          <h2>My Profile & Settings</h2>
          <p>Manage your personal information and security</p>
        </div>
      </div>

      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="profile-tabs">
        {/* Profile Tab */}
        <Tab eventKey="profile" title={<><FaUser /> Profile</>} className="profile-tab-content">
          <div className="profile-card">
            <div className="profile-section">
              <div className="section-header">
                <h3 className="section-title">Personal Information</h3>
                {!editMode && (
                  <button
                    className="edit-profile-btn"
                    onClick={() => setEditMode(true)}
                  >
                    <FaEdit /> Edit Profile
                  </button>
                )}
              </div>
              
              <div className="profile-grid">
                {/* Name Field */}
                <div className="profile-field">
                  <label>
                    <FaUser className="field-icon" /> Full Name *
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="name"
                      value={profile.name}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your full name"
                      required
                    />
                  ) : (
                    <p className="profile-value">{profile.name || 'Not provided'}</p>
                  )}
                </div>

                {/* Phone Field */}
                <div className="profile-field">
                  <label>
                    <FaPhone className="field-icon" /> Mobile Number *
                  </label>
                  {editMode ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your mobile number"
                      required
                    />
                  ) : (
                    <p className="profile-value">{profile.phone || 'Not provided'}</p>
                  )}
                </div>

                {/* Email Field */}
                <div className="profile-field">
                  <label>
                    <FaEnvelope className="field-icon" /> Email
                  </label>
                  {editMode ? (
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your email"
                    />
                  ) : (
                    <p className="profile-value">{profile.email || 'Not provided'}</p>
                  )}
                </div>

                {/* Date of Birth Field */}
                <div className="profile-field">
                  <label>Date of Birth</label>
                  {editMode ? (
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={profile.dateOfBirth}
                      onChange={handleInputChange}
                      className="profile-input"
                    />
                  ) : (
                    <p className="profile-value">
                      {profile.dateOfBirth 
                        ? new Date(profile.dateOfBirth).toLocaleDateString() 
                        : 'Not provided'
                      }
                    </p>
                  )}
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            <div className="profile-section">
              <h3 className="section-title">Address Information</h3>
              
              <div className="profile-grid">
                {/* Address Field */}
                <div className="profile-field full-width">
                  <label>
                    <FaMapMarkerAlt className="field-icon" /> Street Address
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="address"
                      value={profile.address}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your street address"
                    />
                  ) : (
                    <p className="profile-value">{profile.address || 'Not provided'}</p>
                  )}
                </div>

                {/* City Field */}
                <div className="profile-field">
                  <label>City</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="city"
                      value={profile.city}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your city"
                    />
                  ) : (
                    <p className="profile-value">{profile.city || 'Not provided'}</p>
                  )}
                </div>

                {/* State Field */}
                <div className="profile-field">
                  <label>State</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="state"
                      value={profile.state}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your state"
                    />
                  ) : (
                    <p className="profile-value">{profile.state || 'Not provided'}</p>
                  )}
                </div>

                {/* Zip Code Field */}
                <div className="profile-field">
                  <label>Zip Code</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="zipCode"
                      value={profile.zipCode}
                      onChange={handleInputChange}
                      className="profile-input"
                      placeholder="Enter your zip code"
                    />
                  ) : (
                    <p className="profile-value">{profile.zipCode || 'Not provided'}</p>
                  )}
                </div>
              </div>
            </div>

            {editMode && (
              <div className="profile-actions">
                <button
                  className="save-btn"
                  onClick={handleSaveProfile}
                  disabled={saving}
                >
                  <FaSave /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  className="cancel-btn"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  <FaTimes /> Cancel
                </button>
              </div>
            )}
          </div>
        </Tab>

        {/* Password Reset Tab */}
        <Tab eventKey="password" title={<><FaKey /> Reset Password</>} className="password-tab-content">
          <div className="profile-card password-card">
            <div className="password-section">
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
                      value={profile.phone}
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
        </Tab>
      </Tabs>
    </div>
  );
};

export default ProfileDetails;

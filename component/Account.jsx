import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import './Account.css';

export default function Account() {
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      await logout();
      alert('Logged out successfully!');
      navigate('/');
    }
  };

  // Avoid rendering anything if user is undefined or null
  if (!user) {
    return null;
  }

  return (
    <div className="account-container">
      <div className="account-card">
        <h2>My Account</h2>

        <div className="account-info">
          <div className="info-row">
            <span className="label">Name:</span>
            <span className="value">{user.name}</span>
          </div>

          <div className="info-row">
            <span className="label">Email:</span>
            <span className="value">{user.email}</span>
          </div>

          <div className="info-row">
            <span className="label">Role:</span>
            <span className="value">{user.role}</span>
          </div>
        </div>

        <div className="account-actions">
          <button className="btn-home" onClick={() => navigate('/')}>
            Go to Home
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

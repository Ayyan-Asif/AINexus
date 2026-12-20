import { Link, useNavigate } from 'react-router-dom';
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  LogOut,
  ArrowLeft,
  Command
} from 'lucide-react';

import { useAuth } from '../../../context/AuthContext';
import { logoutUser } from '../../../services/authService';

import './Profile.css';

function Profile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const displayName =
    currentUser?.displayName ||
    currentUser?.email?.split('@')[0] ||
    'User';

  const accountDate = currentUser?.metadata?.creationTime
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
    : 'Not available';

  const handleSignOut = async () => {
    try {
      await logoutUser();
      navigate('/signin');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <section className="profile-page">
      <div className="container">

        <Link to="/" className="profile-back">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="profile-heading">
          <span className="section-label">YOUR ACCOUNT</span>
          <h1 className="section-title">
            Account <span>Overview.</span>
          </h1>
          <p className="muted-text">
            Manage your AI Nexus account information.
          </p>
        </div>

        <div className="profile-card">

          <div className="profile-user-header">
            <div className="profile-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2>{displayName}</h2>
              <p>{currentUser?.email}</p>
            </div>
          </div>

          <div className="profile-details">

            <div className="profile-detail">
              <div className="profile-detail-icon">
                <UserRound size={20} />
              </div>
              <div>
                <span>Full Name</span>
                <p>{displayName}</p>
              </div>
            </div>

            <div className="profile-detail">
              <div className="profile-detail-icon">
                <Mail size={20} />
              </div>
              <div>
                <span>Email Address</span>
                <p>{currentUser?.email}</p>
              </div>
            </div>

            <div className="profile-detail">
              <div className="profile-detail-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <span>Email Verification</span>
                <p>
                  {currentUser?.emailVerified
                    ? 'Verified'
                    : 'Not verified'}
                </p>
              </div>
            </div>

            <div className="profile-detail">
              <div className="profile-detail-icon">
                <CalendarDays size={20} />
              </div>
              <div>
                <span>Account Created</span>
                <p>{accountDate}</p>
              </div>
            </div>

          </div>

          <button
            className="profile-signout"
            onClick={handleSignOut}
          >
            Sign Out <LogOut size={17} />
          </button>

        </div>

        <div className="profile-footer">
          <Command size={17} />
          <span>AI NEXUS — DISCOVER. CREATE. BUILD.</span>
        </div>

      </div>
    </section>
  );
}

export default Profile;
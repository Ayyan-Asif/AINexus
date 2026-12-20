import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  Command,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Globe
} from 'lucide-react';

import {
  loginWithEmail,
  loginWithGoogle,
  resetUserPassword
} from '../../../services/authService';

import './SignIn.css';

function SignIn() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [noticeType, setNoticeType] = useState('');
  const [loading, setLoading] = useState(false);

  // Email and password login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setNotice('');

    const formData = new FormData(e.currentTarget);

    const userEmail = formData.get('email').trim();
    const password = formData.get('password');

    try {
      await loginWithEmail(userEmail, password);

      navigate('/');

    } catch (error) {
      console.error('Login error:', error);

      const messages = {
        'auth/user-not-found': 'No account exists with this email.',
        'auth/wrong-password': 'Incorrect email or password.',
        'auth/invalid-credential': 'Incorrect email or password.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/email-not-verified': 'Please verify your email before signing in.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/network-request-failed': 'Network error. Check your internet connection.'
      };

      setNoticeType('error');
      setNotice(messages[error.code] || 'Sign in failed. Please try again.');

    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setLoading(true);
    setNotice('');

    try {
      await loginWithGoogle();

      navigate('/');

    } catch (error) {
      console.error('Google login error:', error);

      const messages = {
        'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
        'auth/popup-blocked': 'Your browser blocked the sign-in popup.',
        'auth/unauthorized-domain': 'This domain is not authorized in Firebase.'
      };

      setNoticeType('error');
      setNotice(messages[error.code] || 'Google sign-in failed.');

    } finally {
      setLoading(false);
    }
  };

  // Password reset
  const handlePasswordReset = async () => {
    if (!email.trim()) {
      setNoticeType('error');
      setNotice('Enter your email address first.');
      return;
    }

    setLoading(true);
    setNotice('');

    try {
      await resetUserPassword(email.trim());

      setNoticeType('success');
      setNotice('Password reset email sent. Check your inbox.');

    } catch (error) {
      console.error('Password reset error:', error);

      setNoticeType('error');
      setNotice(
        error.code === 'auth/invalid-email'
          ? 'Enter a valid email address.'
          : 'Unable to send reset email. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">

      {/* Left Panel */}
      <div className="auth-aside">

        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">
            <Command size={22} />
          </span>
          AI NEXUS
        </Link>

        <div className="auth-aside-content">
          <span className="auth-eyebrow">A BETTER WAY TO DISCOVER</span>

          <h1>
            Make room for
            <span> better ideas.</span>
          </h1>

          <p>
            Your space to explore artificial intelligence,
            discover useful tools and turn possibilities into
            something meaningful.
          </p>
        </div>

        <div className="auth-aside-bottom">
          <span>DISCOVER. CREATE. BUILD.</span>
          <span>01 — AI NEXUS</span>
        </div>

      </div>

      {/* Right Panel */}
      <div className="auth-main">
        <div className="auth-card">

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h2>Sign in to AI Nexus.</h2>
            <p>Enter your details to access your account.</p>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className="auth-google-button"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <Globe size={18} />
            Continue with Google
          </button>

          <div className="auth-divider">
            <span>OR CONTINUE WITH EMAIL</span>
          </div>

          {/* Email Login */}
          <form className="auth-form" onSubmit={handleSubmit}>

            <div className="auth-field">
              <label htmlFor="signin-email">Email Address</label>

              <div className="auth-input-wrapper">
                <Mail size={18} />

                <input
                  id="signin-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="signin-password">Password</label>

              <div className="auth-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="signin-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="auth-form-options">

              <label className="auth-checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="auth-forgot-button"
                onClick={handlePasswordReset}
                disabled={loading}
              >
                Forgot password?
              </button>

            </div>

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
              {!loading && <ArrowRight size={18} />}
            </button>

            {notice && (
              <p className={`auth-notice ${noticeType}`} role="status">
                {notice}
              </p>
            )}

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Create an account</Link>
          </p>

        </div>
      </div>

    </section>
  );
}

export default SignIn;
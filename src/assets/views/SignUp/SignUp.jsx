import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Command,
  Mail,
  LockKeyhole,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Globe
} from 'lucide-react';

import {
  registerWithEmail,
  loginWithGoogle
} from '../../../services/authService';

import './SignUp.css';

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const [noticeType, setNoticeType] = useState('');
  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setNotice('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    if (password !== confirmPassword) {
      setNoticeType('error');
      setNotice('Passwords do not match.');
      setLoading(false);
      return;
    }

    try {
      await registerWithEmail(name, email, password);

      setNoticeType('success');
      setNotice(
        'Account created successfully! Please check your email to verify your account before signing in.'
      );

      e.target.reset();
      setAcceptedTerms(false);

    } catch (error) {
      console.error('Registration error:', error);

      const messages = {
        'auth/email-already-in-use':
          'This email is already registered.',
        'auth/invalid-email':
          'Please enter a valid email address.',
        'auth/weak-password':
          'Your password is too weak.',
        'auth/network-request-failed':
          'Network error. Please check your internet connection.',
        'auth/too-many-requests':
          'Too many attempts. Please try again later.',
        'auth/operation-not-allowed':
          'Email registration is not enabled in Firebase.'
      };

      setNoticeType('error');
      setNotice(
        messages[error.code] || 'Something went wrong. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setNotice('');

    if (!acceptedTerms) {
      setNoticeType('error');
      setNotice('Please accept the Terms of Service first.');
      return;
    }

    setLoading(true);

    try {
      const user = await loginWithGoogle();

      setNoticeType('success');
      setNotice(`Welcome to AI Nexus, ${user.displayName || 'there'}!`);

    } catch (error) {
      console.error('Google registration error:', error);

      const messages = {
        'auth/popup-closed-by-user':
          'Google sign-in was cancelled.',
        'auth/popup-blocked':
          'Your browser blocked the Google sign-in popup.',
        'auth/network-request-failed':
          'Network error. Please try again.'
      };

      setNoticeType('error');
      setNotice(
        messages[error.code] || 'Google sign-in failed. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">

      <div className="auth-aside">
        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon">
            <Command size={22} />
          </span>
          AI NEXUS
        </Link>

        <div className="auth-aside-content">
          <span className="auth-eyebrow">START SOMETHING NEW</span>

          <h1>
            Your next idea
            <span> starts here.</span>
          </h1>

          <p>
            Join a community of curious minds exploring
            artificial intelligence, discovering new tools
            and building better things.
          </p>
        </div>

        <div className="auth-aside-bottom">
          <span>DISCOVER. CREATE. BUILD.</span>
          <span>01 — AI NEXUS</span>
        </div>
      </div>

      <div className="auth-main">
        <div className="auth-card">

          <div className="auth-heading">
            <span className="auth-eyebrow">CREATE YOUR ACCOUNT</span>
            <h2>Join AI Nexus.</h2>
            <p>Enter your details to get started.</p>
          </div>

          <button
            type="button"
            className="auth-google-button"
            onClick={handleGoogleSignUp}
            disabled={loading}
          >
            <Globe size={18} />
            Continue with Google
          </button>

          <div className="auth-divider">
            <span>OR REGISTER WITH EMAIL</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>

            <div className="auth-field">
              <label htmlFor="signup-name">Full Name</label>

              <div className="auth-input-wrapper">
                <User size={18} />

                <input
                  id="signup-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-email">Email Address</label>

              <div className="auth-input-wrapper">
                <Mail size={18} />

                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>

              <div className="auth-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength={8}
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

            <div className="auth-field">
              <label htmlFor="signup-confirm-password">
                Confirm Password
              </label>

              <div className="auth-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>

            <label className="auth-checkbox signup-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
              />

              <span>
                I agree to the Terms of Service and Privacy Policy.
              </span>
            </label>

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>

            {notice && (
              <p className={`auth-notice ${noticeType}`} role="status">
                {notice}
              </p>
            )}

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/signin"> Sign in</Link>
          </p>

        </div>
      </div>

    </section>
  );
}

export default SignUp;
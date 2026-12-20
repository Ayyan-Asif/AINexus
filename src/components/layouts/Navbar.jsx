import { Link, NavLink } from 'react-router-dom';
import {
  ArrowUpRight,
  Command,
  Menu,
  X,
  LogOut,
  UserRound
} from 'lucide-react';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';

import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, isAuthenticated } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Categories', path: '/categories' },
    { name: 'About', path: '/about' },
  ];

  const handleSignOut = async () => {
    try {
      await logoutUser();
      setMenuOpen(false);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const displayName =
    currentUser?.displayName ||
    currentUser?.email?.split('@')[0] ||
    'Account';

  return (
    <motion.header
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">
            <Command size={20} />
          </span>
          <span>
            AI<span className="logo-accent">NEXUS</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Navigation Actions */}
        <div className="navbar-actions">

          {isAuthenticated ? (
            <>
              <div className="navbar-user">
                <UserRound size={17} />
                <span>{displayName}</span>
              </div>

              <button
                type="button"
                className="navbar-signout"
                onClick={handleSignOut}
              >
                Sign Out
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="signin-link">
                Sign In
              </Link>

              <Link to="/signup" className="get-started">
                Get Started
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                <span className="mobile-user">
                  <UserRound size={17} />
                  {displayName}
                </span>

                <button
                  type="button"
                  className="mobile-signout"
                  onClick={handleSignOut}
                >
                  Sign Out <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}

          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  );
}

export default Navbar;
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { isFeatureEnabled } from "../config/featureFlags";
import { theme, createGradientText } from "../styles/theme";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const handleResumeBuilderClick = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      toast.error('To access this feature, please sign in first.');
      navigate('/login');
    }
    setShow(false);
  };

  const styles = {
    navbar: {
      background: theme.colors.primary.gradient,
      backdropFilter: 'blur(20px)',
      boxShadow: theme.shadows.lg,
      padding: '16px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoText: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: theme.typography.fontWeight.black,
      color: theme.colors.neutral.white,
      margin: 0,
      textShadow: '0 2px 10px rgba(0,0,0,0.3)'
    },
    links: {
      display: 'flex',
      alignItems: 'center',
      gap: '32px'
    },
    link: {
      color: theme.colors.neutral.white,
      textDecoration: 'none',
      fontWeight: theme.typography.fontWeight.semibold,
      fontSize: theme.typography.fontSize.base,
      padding: '12px 20px',
      borderRadius: theme.borderRadius.full,
      transition: 'all 0.3s ease',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer'
    },
    linkHover: {
      background: 'rgba(255, 255, 255, 0.15)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)'
    },
    hamburger: {
      display: 'none',
      color: theme.colors.neutral.white,
      fontSize: '24px',
      cursor: 'pointer'
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        <Sparkles style={{ width: '28px', height: '28px', color: '#ffffff' }} />
        <h3 style={styles.logoText}>HireX</h3>
      </div>
      <div style={styles.links}>
        <Link 
          to="/" 
          style={styles.link}
          onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
          onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
          onClick={() => setShow(false)}
        >
          HOME
        </Link>
        <Link 
          to="/jobs" 
          style={styles.link}
          onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
          onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
          onClick={() => setShow(false)}
        >
          JOBS
        </Link>
        <Link 
          to="/resume-builder" 
          style={styles.link}
          onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
          onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
          onClick={handleResumeBuilderClick}
        >
          RESUME BUILDER
        </Link>
        {isAuthenticated ? (
          <Link 
            to="/dashboard" 
            style={styles.link}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
            onClick={() => setShow(false)}
          >
            DASHBOARD
          </Link>
        ) : (
          <Link 
            to="/login" 
            style={styles.link}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
            onClick={() => setShow(false)}
          >
            LOGIN
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

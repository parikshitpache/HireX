import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";
import {
  FaSquareXTwitter,
  FaSquareInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa6";
import { theme } from "../styles/theme";

const Footer = () => {
  const { isAuthenticated } = useSelector((state) => state.user);
  
  const styles = {
    footer: {
      background: 'linear-gradient(135deg, #1f2937 0%, #374151 50%, #4b5563 100%)',
      color: theme.colors.neutral.white,
      padding: '60px 32px 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: theme.spacing.xl,
      maxWidth: '1200px',
      margin: '0 auto'
    },
    section: {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.md
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      marginBottom: theme.spacing.md,
      background: theme.colors.primary.gradient,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md
    },
    logoText: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: theme.typography.fontWeight.black,
      color: theme.colors.neutral.white
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.sm
    },
    listItem: {
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: theme.typography.fontSize.base,
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm
    },
    link: {
      color: 'rgba(255, 255, 255, 0.8)',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      padding: '8px 0'
    },
    linkHover: {
      color: theme.colors.neutral.white,
      transform: 'translateX(4px)'
    },
    copyright: {
      background: 'linear-gradient(135deg, #111827, #1f2937)',
      color: 'rgba(255, 255, 255, 0.7)',
      textAlign: 'center',
      padding: theme.spacing.lg,
      fontSize: theme.typography.fontSize.sm,
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }
  };

  return (
    <>
      <footer style={styles.footer}>
        <div style={styles.section}>
          <div style={styles.logoSection}>
            <Sparkles style={{ width: '24px', height: '24px', color: '#667eea' }} />
            <h4 style={styles.logoText}>HireX</h4>
          </div>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
            Connecting talent with opportunities across the nation. Your dream job is just a click away.
          </p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.title}>Support</h4>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <MapPin style={{ width: '16px', height: '16px' }} />
              Street No.007 Arvi Naka, Wardha, India
            </li>
            <li style={styles.listItem}>
              <Mail style={{ width: '16px', height: '16px' }} />
              HireX@gmail.com
            </li>
            <li style={styles.listItem}>
              <Phone style={{ width: '16px', height: '16px' }} />
              +91 7896383425
            </li>
          </ul>
        </div>

        <div style={styles.section}>
          <h4 style={styles.title}>Quick Links</h4>
          <ul style={styles.list}>
            <li>
              <Link 
                to="/" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/jobs" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                Jobs
              </Link>
            </li>
            {isAuthenticated && (
              <li>
                <Link 
                  to="/dashboard" 
                  style={styles.link}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
                >
                  Dashboard
                </Link>
              </li>
            )}
          </ul>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.title}>Follow Us</h4>
          <ul style={styles.list}>
            <li>
              <Link 
                to="/" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                <FaSquareXTwitter style={{ width: '20px', height: '20px' }} />
                Twitter (X)
              </Link>
            </li>
            <li>
              <Link 
                to="/" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                <FaSquareInstagram style={{ width: '20px', height: '20px' }} />
                Instagram
              </Link>
            </li>
            <li>
              <Link 
                to="/" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                <FaYoutube style={{ width: '20px', height: '20px' }} />
                Youtube
              </Link>
            </li>
            <li>
              <Link 
                to="/" 
                style={styles.link}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.link)}
              >
                <FaLinkedin style={{ width: '20px', height: '20px' }} />
                LinkedIn
              </Link>
            </li>
          </ul>
        </div>
      </footer>
      <div style={styles.copyright}>
        &copy; Copyright 2024. All Rights Reserved By HireX
      </div>
    </>
  );
};

export default Footer;

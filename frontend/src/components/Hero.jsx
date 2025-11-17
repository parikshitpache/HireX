import React from "react";
import { Zap, Star, ArrowRight, Briefcase, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { theme, createGradientText } from "../styles/theme";

const Hero = () => {
  const styles = {
    hero: {
      background: theme.colors.primary.gradient,
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px 24px',
      position: 'relative',
      overflow: 'hidden'
    },
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)
      `,
      animation: 'float 20s ease-in-out infinite'
    },
    content: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '800px'
    },
    title: {
      fontSize: window.innerWidth > 768 ? theme.typography.fontSize['6xl'] : theme.typography.fontSize['4xl'],
      fontWeight: theme.typography.fontWeight.black,
      color: theme.colors.neutral.white,
      marginBottom: theme.spacing.lg,
      textShadow: '0 4px 20px rgba(0,0,0,0.3)',
      letterSpacing: '-2px',
      lineHeight: '1.1'
    },
    subtitle: {
      fontSize: window.innerWidth > 768 ? theme.typography.fontSize.xl : theme.typography.fontSize.lg,
      color: 'rgba(255, 255, 255, 0.9)',
      marginBottom: theme.spacing['2xl'],
      fontWeight: theme.typography.fontWeight.medium,
      textShadow: '0 2px 10px rgba(0,0,0,0.2)'
    },
    description: {
      background: 'rgba(255, 255, 255, 0.15)',
      padding: theme.spacing.xl,
      borderRadius: theme.borderRadius.xl,
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.95)',
      fontSize: theme.typography.fontSize.lg,
      lineHeight: '1.7',
      marginBottom: theme.spacing['2xl'],
      boxShadow: theme.shadows.lg
    },
    features: {
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing.lg,
      flexWrap: 'wrap',
      marginTop: theme.spacing.xl
    },
    feature: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      background: 'rgba(255, 255, 255, 0.15)',
      padding: '12px 20px',
      borderRadius: theme.borderRadius.full,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: theme.colors.neutral.white,
      fontWeight: theme.typography.fontWeight.semibold,
      fontSize: theme.typography.fontSize.base,
      boxShadow: theme.shadows.md,
      transition: 'all 0.3s ease'
    }
  };

  return (
    <section style={styles.hero}>
      <div style={styles.backgroundPattern}></div>
      <div style={styles.content}>
        <h1 style={styles.title}>Find Your Dream Job Today</h1>
        <h4 style={styles.subtitle}>
          Connecting Talent with Opportunities Across the Nation for Every Skill Level
        </h4>
        <div style={styles.description}>
          Explore a vast array of job listings in diverse industries. Whether
          you're a seasoned professional or just starting out, find the perfect
          role to advance your career. Our platform makes job searching easy and
          efficient, bringing you closer to your next big opportunity.
        </div>
        <div style={styles.features}>
          <div style={styles.feature}>
            <Briefcase style={{ width: '20px', height: '20px' }} />
            Thousands of Jobs
          </div>
          <div style={styles.feature}>
            <Zap style={{ width: '20px', height: '20px' }} />
            AI-Powered Matching
          </div>
          <div style={styles.feature}>
            <Star style={{ width: '20px', height: '20px' }} />
            Top Companies
          </div>
          <Link to="/resume-builder" style={{
            ...styles.feature,
            textDecoration: 'none',
            background: 'rgba(255, 255, 255, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.4)'
          }}>
            <FileText style={{ width: '20px', height: '20px' }} />
            AI Resume Builder
          </Link>
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(2deg); }
          66% { transform: translateY(-10px) rotate(-1deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;

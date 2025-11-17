import React, { useState, useMemo } from 'react';
import { Sparkles, Zap, Star, ArrowRight } from 'lucide-react';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    experience: [],
    education: [],
    skills: [],
  });

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  };

  const styles = useMemo(() => ({
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
      position: 'relative'
    },
    header: {
      position: 'relative',
      zIndex: 2,
      padding: '50px 0',
      textAlign: 'center'
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px'
    },
    titleContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      marginBottom: '24px',
      flexWrap: 'wrap'
    },
    iconContainer: {
      background: 'rgba(255, 255, 255, 0.2)',
      padding: '20px',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    title: {
      fontSize: '48px',
      fontWeight: '900',
      color: '#ffffff',
      letterSpacing: '-2px',
      lineHeight: '1.1'
    },
    subtitle: {
      fontSize: '20px',
      color: 'rgba(255, 255, 255, 0.95)',
      fontWeight: '400',
      marginBottom: '32px'
    },
    features: {
      display: 'flex',
      justifyContent: 'center',
      gap: '24px',
      flexWrap: 'wrap',
      marginTop: '24px'
    },
    feature: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'rgba(255, 255, 255, 0.15)',
      padding: '16px 24px',
      borderRadius: '50px',
      color: '#ffffff',
      fontWeight: '600',
      fontSize: '16px'
    },
    mainContent: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 24px 60px'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(600px, 1fr))',
      gap: '40px',
      alignItems: 'start'
    },
    columnContainer: {
      position: 'relative'
    }
  }), []);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.titleContainer}>
            <div style={styles.iconContainer}>
              <Sparkles style={{ width: '40px', height: '40px', color: '#ffffff' }} />
            </div>
            <h1 style={styles.title}>AI Resume Builder</h1>
          </div>
          <p style={styles.subtitle}>
            Create professional, ATS-friendly resumes with the power of artificial intelligence
          </p>
          
          <div style={styles.features}>
            <div style={styles.feature}>
              <Zap style={{ width: '20px', height: '20px' }} />
              AI-Powered Enhancement
            </div>
            <div style={styles.feature}>
              <Star style={{ width: '20px', height: '20px' }} />
              Professional Templates
            </div>
            <div style={styles.feature}>
              <ArrowRight style={{ width: '20px', height: '20px' }} />
              ATS Optimized
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.contentGrid}>
          {/* Left Column - Form */}
          <div style={styles.columnContainer}>
            <ResumeForm resumeData={resumeData} updateResumeData={updateResumeData} />
          </div>

          {/* Right Column - Preview */}
          <div style={styles.columnContainer}>
            <ResumePreview resumeData={resumeData} />
          </div>
        </div>
      </div>


    </div>
  );
};

export default ResumeBuilder;
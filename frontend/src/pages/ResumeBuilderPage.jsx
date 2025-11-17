import React, { useState } from 'react';
import ResumeForm from '../features/resume-builder/components/ResumeForm';
import ResumePreview from '../features/resume-builder/components/ResumePreview';

const ResumeBuilderPage = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    experience: [],
    education: [],
    skills: []
  });

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      padding: '40px 20px'
    },
    content: {
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
      alignItems: 'start'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <ResumeForm resumeData={resumeData} updateResumeData={updateResumeData} />
        <ResumePreview resumeData={resumeData} />
      </div>
    </div>
  );
};

export default ResumeBuilderPage;
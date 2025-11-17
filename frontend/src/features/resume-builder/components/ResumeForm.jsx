import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { enhanceWithAI, generateAISummary, improveJobDescription } from '../../../store/slices/resumeSlice';
import { Sparkles, User, Briefcase, GraduationCap, Award, Plus, Loader2, Wand2 } from 'lucide-react';

const ResumeForm = ({ resumeData, updateResumeData }) => {
  const [activeSection, setActiveSection] = useState('personalInfo');
  const [improvingIndex, setImprovingIndex] = useState(null);
  const [skillsInput, setSkillsInput] = useState(resumeData.skills.join(', '));
  const dispatch = useDispatch();
  const { aiLoading } = useSelector(state => state.resume);
  const { isAuthenticated } = useSelector(state => state.user);

  const sections = [
    { id: 'personalInfo', label: 'Personal Info', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Award },
  ];

  const handleEnhanceWithAI = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to use AI features');
      return;
    }
    if (!resumeData.personalInfo.name) {
      toast.error('Please add your name first');
      return;
    }
    
    try {
      console.log('Starting AI enhancement...');
      const response = await dispatch(enhanceWithAI(resumeData));
      console.log('Enhancement response received:', response);
      if (response.success) {
        const enhanced = response.enhancedResume;
        if (enhanced.personalInfo) updateResumeData('personalInfo', enhanced.personalInfo);
        if (enhanced.summary) updateResumeData('summary', enhanced.summary);
        if (enhanced.experience) updateResumeData('experience', enhanced.experience);
        if (enhanced.education) updateResumeData('education', enhanced.education);
        if (enhanced.skills) updateResumeData('skills', enhanced.skills);
        toast.success('✨ Resume enhanced with AI!');
      }
    } catch (error) {
      console.error('Enhancement failed:', error);
      console.error('Error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      const errorMessage = error.response?.data?.message || error.message || 'Failed to enhance resume';
      toast.error(errorMessage);
    }
  };

  const handleGenerateAISummary = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to use AI features');
      return;
    }
    if (!resumeData.personalInfo.name) {
      toast.error('Please add your personal information first');
      return;
    }
    
    try {
      console.log('Starting summary generation...');
      const response = await dispatch(generateAISummary(
        resumeData.personalInfo,
        resumeData.experience,
        resumeData.skills
      ));
      console.log('Summary response received:', response);
      if (response.success) {
        updateResumeData('summary', response.summary);
        toast.success('✨ AI summary generated!');
      }
    } catch (error) {
      console.error('Summary generation failed:', error);
      console.error('Error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      const errorMessage = error.response?.data?.message || error.message || 'Failed to generate summary';
      toast.error(errorMessage);
    }
  };

  const handleImproveJobDescription = async (index) => {
    if (!isAuthenticated) {
      toast.error('Please login to use AI features');
      return;
    }
    const exp = resumeData.experience[index];
    if (!exp.description || !exp.position) {
      toast.error('Please add job description and position first');
      return;
    }
    
    setImprovingIndex(index);
    try {
      const response = await dispatch(improveJobDescription(exp.description, exp.position));
      if (response.success) {
        updateExperience(index, 'description', response.improvedDescription);
        toast.success('✨ Description improved!');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to improve description';
      toast.error(errorMessage);
    } finally {
      setImprovingIndex(null);
    }
  };

  const handlePersonalInfoChange = (field, value) => {
    updateResumeData('personalInfo', { ...resumeData.personalInfo, [field]: value });
  };

  const addExperience = () => {
    const newExp = { company: '', position: '', duration: '', description: '' };
    updateResumeData('experience', [...resumeData.experience, newExp]);
  };

  const updateExperience = (index, field, value) => {
    const updated = resumeData.experience.map((exp, i) => 
      i === index ? { ...exp, [field]: value } : exp
    );
    updateResumeData('experience', updated);
  };

  const removeExperience = (index) => {
    const updated = resumeData.experience.filter((_, i) => i !== index);
    updateResumeData('experience', updated);
  };

  const addEducation = () => {
    const newEdu = { institution: '', degree: '', year: '' };
    updateResumeData('education', [...resumeData.education, newEdu]);
  };

  const updateEducation = (index, field, value) => {
    const updated = resumeData.education.map((edu, i) => 
      i === index ? { ...edu, [field]: value } : edu
    );
    updateResumeData('education', updated);
  };

  const removeEducation = (index) => {
    const updated = resumeData.education.filter((_, i) => i !== index);
    updateResumeData('education', updated);
  };

  const handleSkillsChange = (value) => {
    setSkillsInput(value);
    const skills = value ? value.split(',').map(skill => skill.trim()).filter(skill => skill) : [];
    updateResumeData('skills', skills);
  };

  // Update skillsInput when resumeData.skills changes externally (AI enhancement)
  React.useEffect(() => {
    const currentSkillsString = resumeData.skills.join(', ');
    if (currentSkillsString !== skillsInput && resumeData.skills.length > 0) {
      setSkillsInput(currentSkillsString);
    }
  }, [resumeData.skills]);

  const styles = {
    container: {
      backgroundColor: '#ffffff',
      borderRadius: '20px',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      position: 'relative'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      color: '#ffffff',
      padding: '32px',
      borderRadius: '20px 20px 0 0',
      position: 'relative'
    },
    headerContent: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative',
      zIndex: 2,
      flexWrap: 'wrap',
      gap: '16px'
    },
    headerTitle: {
      fontSize: '28px',
      fontWeight: '800',
      marginBottom: '8px',
      background: 'linear-gradient(45deg, #ffffff, #f0f8ff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: '0 2px 10px rgba(0,0,0,0.3)'
    },
    headerSubtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '16px',
      fontWeight: '400'
    },
    enhanceButton: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
      color: '#ffffff',
      padding: '14px 28px',
      borderRadius: '50px',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
    },
    enhanceButtonHover: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.2))',
      transform: 'translateY(-2px) scale(1.05)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)'
    },
    tabsContainer: {
      borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
      background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8), rgba(248, 250, 252, 0.8))'
    },
    tabs: {
      display: 'flex',
      padding: '0 24px',
      gap: '8px'
    },
    tab: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '16px 24px',
      borderRadius: '12px 12px 0 0',
      fontWeight: '600',
      fontSize: '15px',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      color: '#64748b',
      position: 'relative',
      background: 'transparent'
    },
    activeTab: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: '#ffffff',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
    },
    content: {
      padding: '32px',
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 250, 252, 0.9))'
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '32px',
      padding: '16px 0',
      borderBottom: '2px solid rgba(102, 126, 234, 0.1)'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: '-0.5px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px'
    },
    inputGroup: {
      marginBottom: '16px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '16px 20px',
      border: '2px solid rgba(102, 126, 234, 0.1)',
      borderRadius: '12px',
      fontSize: '16px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      outline: 'none',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#667eea',
      boxShadow: '0 0 0 4px rgba(102, 126, 234, 0.15), 0 8px 25px rgba(102, 126, 234, 0.1)',
      transform: 'translateY(-2px)',
      background: 'rgba(255, 255, 255, 0.95)'
    },
    textarea: {
      width: '100%',
      padding: '16px 20px',
      border: '2px solid rgba(102, 126, 234, 0.1)',
      borderRadius: '12px',
      fontSize: '16px',
      resize: 'none',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      outline: 'none',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      lineHeight: '1.6',
      boxSizing: 'border-box'
    },
    summaryContainer: {
      marginBottom: '24px'
    },
    summaryHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '12px'
    },
    aiButton: {
      background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      color: '#ffffff',
      padding: '12px 20px',
      borderRadius: '25px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 8px 25px rgba(139, 92, 246, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    sectionContainer: {
      marginBottom: '24px'
    },
    sectionHeaderWithButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px'
    },
    addButton: {
      background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      color: '#ffffff',
      padding: '12px 20px',
      borderRadius: '25px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)'
    },
    card: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 250, 252, 0.8))',
      padding: '28px',
      borderRadius: '16px',
      border: '1px solid rgba(102, 126, 234, 0.1)',
      marginBottom: '20px',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '16px'
    },
    cardTitle: {
      fontWeight: '600',
      color: '#111827'
    },
    removeButton: {
      color: '#ef4444',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      border: 'none',
      background: 'none'
    },
    descriptionContainer: {
      marginBottom: '16px'
    },
    descriptionHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '8px'
    },
    improveButton: {
      background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
      color: '#ffffff',
      padding: '8px 16px',
      borderRadius: '20px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 6px 20px rgba(16, 185, 129, 0.3)'
    },
    emptyState: {
      textAlign: 'center',
      padding: '48px 0',
      color: '#6b7280'
    },
    emptyStateIcon: {
      width: '48px',
      height: '48px',
      margin: '0 auto 16px',
      color: '#d1d5db'
    },
    skillsPreview: {
      marginTop: '16px'
    },
    skillsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginTop: '12px'
    },
    skillTag: {
      background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
      color: '#1e40af',
      padding: '8px 16px',
      borderRadius: '25px',
      fontSize: '14px',
      fontWeight: '600',
      border: '1px solid rgba(30, 64, 175, 0.2)',
      boxShadow: '0 4px 12px rgba(30, 64, 175, 0.15)',
      transition: 'all 0.2s ease'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header with AI Enhancement */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div>
            <h2 style={styles.headerTitle}>Build Your Resume</h2>
            <p style={styles.headerSubtitle}>Fill in your details and let AI enhance them</p>
          </div>
          <button
            onClick={handleEnhanceWithAI}
            disabled={aiLoading}
            style={{
              ...styles.enhanceButton,
              opacity: aiLoading ? 0.5 : 1,
              cursor: aiLoading ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (!aiLoading) {
                Object.assign(e.target.style, styles.enhanceButtonHover);
              }
            }}
            onMouseLeave={(e) => {
              if (!aiLoading) {
                Object.assign(e.target.style, styles.enhanceButton);
              }
            }}
          >
            {aiLoading ? (
              <Loader2 style={{ width: '20px', height: '20px', animation: 'spin 1s linear infinite' }} />
            ) : (
              <Sparkles style={{ width: '20px', height: '20px' }} />
            )}
            {aiLoading ? 'Enhancing...' : 'Enhance with AI'}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={styles.tabsContainer}>
        <nav style={styles.tabs}>
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                style={{
                  ...styles.tab,
                  ...(activeSection === section.id ? styles.activeTab : {})
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== section.id) {
                    e.target.style.background = 'rgba(102, 126, 234, 0.1)';
                    e.target.style.color = '#667eea';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== section.id) {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#64748b';
                  }
                }}
              >
                <Icon style={{ width: '16px', height: '16px' }} />
                {section.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Form Content */}
      <div style={styles.content}>
        {activeSection === 'personalInfo' && (
          <div>
            <div style={styles.sectionHeader}>
              <User style={{ width: '24px', height: '24px', color: '#2563eb' }} />
              <h3 style={styles.sectionTitle}>Personal Information</h3>
            </div>
            
            <div style={styles.grid}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={resumeData.personalInfo.name}
                  onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                  style={styles.input}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => Object.assign(e.target.style, styles.input)}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                  style={styles.input}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => Object.assign(e.target.style, styles.input)}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                  style={styles.input}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => Object.assign(e.target.style, styles.input)}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Location</label>
                <input
                  type="text"
                  placeholder="New York, NY"
                  value={resumeData.personalInfo.location}
                  onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                  style={styles.input}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => Object.assign(e.target.style, styles.input)}
                />
              </div>
            </div>

            <div style={styles.summaryContainer}>
              <div style={styles.summaryHeader}>
                <label style={styles.label}>Professional Summary</label>
                <button
                  onClick={handleGenerateAISummary}
                  disabled={aiLoading}
                  style={{
                    ...styles.aiButton,
                    opacity: aiLoading ? 0.5 : 1,
                    cursor: aiLoading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {aiLoading ? (
                    <Loader2 style={{ width: '16px', height: '16px', animation: 'spin 1s linear infinite' }} />
                  ) : (
                    <Wand2 style={{ width: '16px', height: '16px' }} />
                  )}
                  {aiLoading ? 'Generating...' : 'Generate AI Summary'}
                </button>
              </div>
              <textarea
                placeholder="Write a compelling professional summary that highlights your key strengths and experience..."
                value={resumeData.summary}
                onChange={(e) => updateResumeData('summary', e.target.value)}
                rows="4"
                style={styles.textarea}
                onFocus={(e) => Object.assign(e.target.style, { ...styles.textarea, ...styles.inputFocus })}
                onBlur={(e) => Object.assign(e.target.style, styles.textarea)}
              />
            </div>
          </div>
        )}

        {activeSection === 'experience' && (
          <div style={styles.sectionContainer}>
            <div style={styles.sectionHeaderWithButton}>
              <div style={styles.sectionHeader}>
                <Briefcase style={{ width: '24px', height: '24px', color: '#2563eb' }} />
                <h3 style={styles.sectionTitle}>Work Experience</h3>
              </div>
              <button 
                onClick={addExperience} 
                style={styles.addButton}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px) scale(1.05)';
                  e.target.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'none';
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                }}
              >
                <Plus style={{ width: '16px', height: '16px' }} />
                Add Experience
              </button>
            </div>

            {resumeData.experience.map((exp, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.cardTitle}>Experience #{index + 1}</h4>
                  <button
                    onClick={() => removeExperience(index)}
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
                
                <div style={styles.grid}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Company</label>
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) => updateExperience(index, 'company', e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Position</label>
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.position}
                      onChange={(e) => updateExperience(index, 'position', e.target.value)}
                      style={styles.input}
                    />
                  </div>
                </div>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Duration</label>
                  <input
                    type="text"
                    placeholder="Jan 2020 - Present"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                    style={styles.input}
                  />
                </div>
                
                <div style={styles.descriptionContainer}>
                  <div style={styles.descriptionHeader}>
                    <label style={styles.label}>Description</label>
                    <button
                      onClick={() => handleImproveJobDescription(index)}
                      disabled={improvingIndex === index}
                      style={{
                        ...styles.improveButton,
                        opacity: improvingIndex === index ? 0.5 : 1,
                        cursor: improvingIndex === index ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {improvingIndex === index ? (
                        <Loader2 style={{ width: '12px', height: '12px', animation: 'spin 1s linear infinite' }} />
                      ) : (
                        <Sparkles style={{ width: '12px', height: '12px' }} />
                      )}
                      {improvingIndex === index ? 'Improving...' : 'Improve'}
                    </button>
                  </div>
                  <textarea
                    placeholder="Describe your responsibilities and achievements..."
                    value={exp.description}
                    onChange={(e) => updateExperience(index, 'description', e.target.value)}
                    rows="3"
                    style={styles.textarea}
                  />
                </div>
              </div>
            ))}

            {resumeData.experience.length === 0 && (
              <div style={styles.emptyState}>
                <Briefcase style={styles.emptyStateIcon} />
                <p style={{ fontWeight: '500' }}>No work experience added yet.</p>
                <p style={{ fontSize: '14px' }}>Click "Add Experience" to get started.</p>
              </div>
            )}
          </div>
        )}

        {activeSection === 'education' && (
          <div style={styles.sectionContainer}>
            <div style={styles.sectionHeaderWithButton}>
              <div style={styles.sectionHeader}>
                <GraduationCap style={{ width: '24px', height: '24px', color: '#2563eb' }} />
                <h3 style={styles.sectionTitle}>Education</h3>
              </div>
              <button 
                onClick={addEducation} 
                style={styles.addButton}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px) scale(1.05)';
                  e.target.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'none';
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                }}
              >
                <Plus style={{ width: '16px', height: '16px' }} />
                Add Education
              </button>
            </div>

            {resumeData.education.map((edu, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.cardTitle}>Education #{index + 1}</h4>
                  <button
                    onClick={() => removeEducation(index)}
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
                
                <div style={styles.grid}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Institution</label>
                    <input
                      type="text"
                      placeholder="University Name"
                      value={edu.institution}
                      onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Degree</label>
                    <input
                      type="text"
                      placeholder="Bachelor of Science"
                      value={edu.degree}
                      onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                      style={styles.input}
                    />
                  </div>
                </div>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Year</label>
                  <input
                    type="text"
                    placeholder="2020"
                    value={edu.year}
                    onChange={(e) => updateEducation(index, 'year', e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>
            ))}

            {resumeData.education.length === 0 && (
              <div style={styles.emptyState}>
                <GraduationCap style={styles.emptyStateIcon} />
                <p style={{ fontWeight: '500' }}>No education added yet.</p>
                <p style={{ fontSize: '14px' }}>Click "Add Education" to get started.</p>
              </div>
            )}
          </div>
        )}

        {activeSection === 'skills' && (
          <div style={styles.sectionContainer}>
            <div style={styles.sectionHeader}>
              <Award style={{ width: '24px', height: '24px', color: '#2563eb' }} />
              <h3 style={styles.sectionTitle}>Skills</h3>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Skills (separate with commas)
              </label>
              <textarea
                placeholder="JavaScript, React, Node.js, Python, SQL, Project Management, AWS, Docker..."
                value={skillsInput}
                onChange={(e) => handleSkillsChange(e.target.value)}
                rows="4"
                style={styles.textarea}
              />
            </div>

            {resumeData.skills.length > 0 && (
              <div style={styles.skillsPreview}>
                <h4 style={{ ...styles.label, marginBottom: '12px' }}>Preview:</h4>
                <div style={styles.skillsContainer}>
                  {resumeData.skills.map((skill, index) => (
                    <span key={index} style={styles.skillTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeForm;
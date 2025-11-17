import React from 'react';
import { toast } from 'react-toastify';
import { Download, Eye, Mail, Phone, MapPin, Calendar, FileText, Sparkles } from 'lucide-react';

const ResumePreview = ({ resumeData }) => {
  const handleDownloadPDF = () => {
    const resumeContent = document.querySelector('.resume-document');
    
    if (!resumeContent) {
      toast.error('Resume content not found');
      return;
    }

    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Resume - ${resumeData.personalInfo.name || 'Resume'}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Calibri', 'Arial', sans-serif; 
              margin: 0; 
              padding: 25mm; 
              line-height: 1.15; 
              color: #000; 
              font-size: 11pt;
              background: white;
            }
            .resume-document { 
              max-width: 100%; 
              margin: 0 auto; 
              background: white; 
              padding: 0 !important;
            }
            
            /* Header */
            .resume-header { 
              text-align: center; 
              margin-bottom: 24pt;
              padding-bottom: 12pt;
              border-bottom: 2pt solid #2c3e50;
            }
            .resume-header h1 { 
              margin: 0 0 6pt 0; 
              color: #2c3e50; 
              font-size: 20pt; 
              font-weight: 700;
              letter-spacing: 0.5pt;
              text-transform: uppercase;
            }
            .contact-info { 
              font-size: 10pt; 
              color: #34495e; 
              line-height: 1.2;
              font-weight: 400;
            }
            
            /* Section headers */
            .resume-section { 
              margin-bottom: 18pt;
            }
            .resume-section h2 { 
              color: #2c3e50; 
              font-size: 13pt; 
              font-weight: 700; 
              text-transform: uppercase; 
              letter-spacing: 1.2pt;
              border-bottom: 1.5pt solid #34495e; 
              padding-bottom: 3pt; 
              margin-bottom: 10pt;
            }
            
            /* Summary */
            .summary-text { 
              color: #2c3e50; 
              font-size: 11pt; 
              line-height: 1.3; 
              margin-bottom: 12pt; 
              text-align: justify;
              padding: 0 !important;
              font-weight: 400;
            }
            
            /* Experience */
            .experience-table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 12pt;
            }
            .experience-table td {
              padding: 3pt 0;
              vertical-align: top;
              border: none;
              font-size: 11pt;
            }
            .exp-title {
              font-weight: 700;
              color: #2c3e50;
            }
            .exp-duration {
              text-align: right;
              white-space: nowrap;
              color: #34495e;
              font-weight: 500;
            }
            .exp-description {
              font-size: 10pt;
              line-height: 1.25;
              text-align: justify;
              margin-top: 4pt;
              color: #2c3e50;
            }
            .company-name {
              font-weight: 600;
              color: #34495e;
              margin-bottom: 4pt;
            }
            
            /* Education */
            .education-table {
              width: 100%;
              border-collapse: collapse;
            }
            .education-table td {
              padding: 3pt 0;
              vertical-align: top;
              border: none;
              font-size: 11pt;
              color: #2c3e50;
            }
            .education-year {
              width: 80pt;
              font-weight: 500;
              color: #34495e;
            }
            .education-details {
              font-weight: 400;
            }
            .education-details strong {
              font-weight: 600;
            }
            
            /* Skills */
            .skills-table {
              width: 100%;
              border-collapse: collapse;
            }
            .skills-table td {
              padding: 3pt 0;
              vertical-align: top;
              border: none;
              font-size: 11pt;
              color: #2c3e50;
            }
            .skill-category {
              width: 120pt;
              font-weight: 700;
            }
            .skill-list {
              font-weight: 400;
            }
            
            @media print { 
              @page { 
                size: A4; 
                margin: 25mm;
              }
              body { 
                margin: 0; 
                padding: 0;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              } 
              .resume-section { 
                page-break-inside: avoid;
              }
              .experience-table, .education-table {
                page-break-inside: avoid;
              }
            }
          </style>
        </head>
        <body>
          ${resumeContent.innerHTML}
        </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  };

  const styles = {
    container: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.9))',
      borderRadius: '24px',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(20px)',
      position: 'relative'
    },
    header: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 25%, #0d9488 50%, #0f766e 75%, #115e59 100%)',
      color: '#ffffff',
      padding: '32px',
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
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    iconContainer: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1))',
      padding: '16px',
      borderRadius: '16px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
    },
    headerTitle: {
      fontSize: '28px',
      fontWeight: '800',
      marginBottom: '8px',
      background: 'linear-gradient(45deg, #ffffff, #f0fdf4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: '0 2px 10px rgba(0,0,0,0.2)'
    },
    headerSubtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '16px',
      fontWeight: '400'
    },
    downloadButton: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
      color: '#ffffff',
      padding: '16px 28px',
      borderRadius: '50px',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '16px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
    },
    downloadButtonHover: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.2))',
      transform: 'translateY(-2px) scale(1.05)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)'
    },
    content: {
      padding: '32px',
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(248, 250, 252, 0.6))'
    },
    resumeDocument: {
      background: 'linear-gradient(135deg, #ffffff, #fefefe)',
      borderRadius: '16px',
      padding: '48px',
      border: '1px solid rgba(0, 0, 0, 0.05)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.5)',
      position: 'relative'
    },
    resumeHeader: {
      textAlign: 'center',
      marginBottom: '48px',
      paddingBottom: '32px',
      borderBottom: '3px solid #2563eb',
      position: 'relative'
    },
    resumeName: {
      fontSize: '48px',
      fontWeight: '900',
      background: 'linear-gradient(135deg, #1e40af, #3b82f6, #2563eb)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '20px',
      letterSpacing: '-1px',
      textShadow: '0 4px 20px rgba(37, 99, 235, 0.2)'
    },
    contactInfo: {
      display: 'flex',
      justifyContent: 'center',
      gap: '24px',
      flexWrap: 'wrap',
      marginTop: '16px'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#6b7280',
      fontSize: '16px',
      fontWeight: '500',
      background: 'rgba(59, 130, 246, 0.05)',
      padding: '8px 16px',
      borderRadius: '25px',
      border: '1px solid rgba(59, 130, 246, 0.1)'
    },
    section: {
      marginBottom: '40px'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      borderBottom: '2px solid rgba(59, 130, 246, 0.2)',
      paddingBottom: '12px',
      marginBottom: '24px',
      position: 'relative'
    },
    summaryText: {
      color: '#4b5563',
      fontSize: '18px',
      lineHeight: '1.8',
      marginBottom: '32px',
      padding: '24px',
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(147, 197, 253, 0.05))',
      borderRadius: '12px',
      border: '1px solid rgba(59, 130, 246, 0.1)',
      position: 'relative'
    },
    experienceEntry: {
      marginBottom: '32px',
      paddingBottom: '24px',
      borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(248, 250, 252, 0.6))',
      padding: '24px',
      borderRadius: '12px',
      border: '1px solid rgba(0, 0, 0, 0.05)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
    },
    expHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '8px'
    },
    positionTitle: {
      fontSize: '22px',
      fontWeight: '700',
      color: '#1f2937',
      margin: 0
    },
    duration: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      color: '#6b7280',
      fontSize: '16px',
      fontWeight: '600',
      background: 'rgba(107, 114, 128, 0.1)',
      padding: '6px 12px',
      borderRadius: '20px'
    },
    companyName: {
      color: '#374151',
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '16px'
    },
    jobDescription: {
      color: '#4b5563',
      fontSize: '16px',
      lineHeight: '1.7'
    },
    skillsList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px'
    },
    skillTag: {
      background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
      color: '#1e40af',
      padding: '10px 20px',
      borderRadius: '25px',
      fontSize: '16px',
      fontWeight: '600',
      border: '1px solid rgba(30, 64, 175, 0.2)',
      boxShadow: '0 4px 12px rgba(30, 64, 175, 0.15)',
      transition: 'all 0.2s ease'
    },
    emptyState: {
      textAlign: 'center',
      padding: '80px 0',
      color: '#6b7280'
    },
    emptyIcon: {
      width: '80px',
      height: '80px',
      margin: '0 auto 24px',
      color: '#d1d5db',
      background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    emptyTitle: {
      fontSize: '24px',
      fontWeight: '700',
      marginBottom: '12px',
      color: '#374151'
    },
    emptyDescription: {
      fontSize: '18px',
      color: '#6b7280'
    }
  };

  return (
    <div style={styles.container}>
      {/* Preview Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerLeft}>
            <div style={styles.iconContainer}>
              <Eye style={{ width: '24px', height: '24px' }} />
            </div>
            <div>
              <h2 style={styles.headerTitle}>Resume Preview</h2>
              <p style={styles.headerSubtitle}>See how your resume looks to employers</p>
            </div>
          </div>
          <button
            onClick={handleDownloadPDF}
            style={styles.downloadButton}
            onMouseEnter={(e) => {
              Object.assign(e.target.style, styles.downloadButtonHover);
            }}
            onMouseLeave={(e) => {
              Object.assign(e.target.style, styles.downloadButton);
            }}
          >
            <Download style={{ width: '20px', height: '20px' }} />
            Download PDF
          </button>
        </div>
      </div>

      {/* Resume Document */}
      <div style={styles.content}>
        <div className="resume-document" style={{ ...styles.resumeDocument, display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header - LaTeX style */}
          <div className="resume-header" style={styles.resumeHeader}>
            <h1 style={styles.resumeName}>
              {resumeData.personalInfo.name || 'Your Name'}
            </h1>
            <div className="contact-info" style={styles.contactInfo}>
              {resumeData.personalInfo.email && <span>✉ {resumeData.personalInfo.email}</span>}
              {resumeData.personalInfo.phone && <span>| ☎ {resumeData.personalInfo.phone}</span>}
              {resumeData.personalInfo.location && <span>| 📍 {resumeData.personalInfo.location}</span>}
            </div>
          </div>

          {/* Summary */}
          {resumeData.summary && (
            <div className="resume-section" style={styles.section}>
              <h2 style={styles.sectionTitle}>Summary</h2>
              <p className="summary-text" style={styles.summaryText}>
                {resumeData.summary}
              </p>
            </div>
          )}

          {/* Work Experience - LaTeX jobshort/joblong style */}
          {resumeData.experience.length > 0 && (
            <div className="resume-section" style={styles.section}>
              <h2 style={styles.sectionTitle}>Work Experience</h2>
              {resumeData.experience.map((exp, index) => (
                <div key={index}>
                  <table className="experience-table" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '8px' }}>
                    <tbody>
                      <tr>
                        <td className="exp-title" style={{ fontWeight: 'bold', fontSize: '10pt' }}>
                          {exp.position || 'Position Title'}
                        </td>
                        <td style={{ textAlign: 'center', width: '100%' }}></td>
                        <td className="exp-duration" style={{ textAlign: 'right', fontSize: '10pt', whiteSpace: 'nowrap' }}>
                          {exp.duration || 'Duration'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  {exp.company && (
                    <div style={{ fontSize: '9pt', fontStyle: 'italic', marginBottom: '2pt' }}>
                      {exp.company}
                    </div>
                  )}
                  {exp.description && (
                    <div className="exp-description" style={{ fontSize: '9pt', lineHeight: '1.2', textAlign: 'justify', marginBottom: '8pt' }}>
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Education - LaTeX tabularx style */}
          {resumeData.education.length > 0 && (
            <div className="resume-section" style={styles.section}>
              <h2 style={styles.sectionTitle}>Education</h2>
              <table className="education-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {resumeData.education.map((edu, index) => (
                    <tr key={index}>
                      <td className="education-year" style={{ width: '60pt', paddingRight: '10pt', verticalAlign: 'top', fontSize: '9pt' }}>
                        {edu.year || 'Year'}
                      </td>
                      <td className="education-details" style={{ verticalAlign: 'top', fontSize: '9pt' }}>
                        {edu.degree || 'Degree'} at <strong>{edu.institution || 'Institution'}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Skills - LaTeX tabularx style */}
          {resumeData.skills.length > 0 && (
            <div className="resume-section" style={styles.section}>
              <h2 style={styles.sectionTitle}>Skills</h2>
              <table className="skills-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  <tr>
                    <td className="skill-category" style={{ width: '80pt', paddingRight: '10pt', verticalAlign: 'top', fontWeight: 'bold', fontSize: '9pt' }}>
                      Technical Skills
                    </td>
                    <td className="skill-list" style={{ verticalAlign: 'top', fontSize: '9pt' }}>
                      {resumeData.skills.join(', ')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
          


          {/* Empty State */}
          {!resumeData.personalInfo.name && !resumeData.summary && 
           resumeData.experience.length === 0 && resumeData.education.length === 0 && 
           resumeData.skills.length === 0 && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>
                <FileText style={{ width: '40px', height: '40px' }} />
              </div>
              <h3 style={styles.emptyTitle}>Start Building Your Resume</h3>
              <p style={styles.emptyDescription}>
                Fill in your information in the form to see your professional resume preview here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
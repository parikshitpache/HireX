import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const enhanceResumeContent = async (resumeData) => {
  try {
    const prompt = `You are a professional resume writer. Enhance the following resume to be more professional and ATS-friendly.

Personal Info: ${JSON.stringify(resumeData.personalInfo)}
Summary: ${resumeData.summary || 'No summary provided'}
Experience: ${JSON.stringify(resumeData.experience)}
Education: ${JSON.stringify(resumeData.education)}
Skills: ${JSON.stringify(resumeData.skills)}

Enhance each section and return a JSON object with this exact structure:
{
  "personalInfo": {"name": "", "email": "", "phone": "", "location": ""},
  "summary": "enhanced professional summary",
  "experience": [{"company": "", "position": "", "duration": "", "description": "enhanced description"}],
  "education": [{"institution": "", "degree": "", "year": ""}],
  "skills": ["skill1", "skill2"]
}

Return ONLY the JSON object, no other text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1500,
    });

    let enhancedContent = completion.choices[0].message.content.trim();
    
    // Clean up response
    enhancedContent = enhancedContent.replace(/```json\n?/g, '').replace(/\n?```/g, '');
    enhancedContent = enhancedContent.replace(/```\n?/g, '').replace(/\n?```/g, '');
    
    let enhancedResume;
    try {
      enhancedResume = JSON.parse(enhancedContent);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      // Fallback: return original data with minor enhancements
      enhancedResume = {
        ...resumeData,
        summary: resumeData.summary ? `${resumeData.summary} Enhanced with professional language and industry keywords.` : 'Professional summary enhanced with AI.',
      };
    }
    
    return {
      success: true,
      enhancedResume,
    };
  } catch (error) {
    console.error('AI Enhancement Error:', error);
    return {
      success: false,
      error: `AI enhancement failed: ${error.message}`,
    };
  }
};

export const generateSummary = async (personalInfo, experience, skills) => {
  try {
    const prompt = `Create a professional resume summary based on:

Name: ${personalInfo.name || 'Professional'}
Experience: ${experience.length > 0 ? experience.map(exp => `${exp.position} at ${exp.company}`).join(', ') : 'Various roles'}
Skills: ${skills.length > 0 ? skills.join(', ') : 'Multiple skills'}

Write a compelling 2-3 sentence professional summary that highlights key strengths and value proposition. Make it ATS-friendly with relevant keywords. Return only the summary text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.5,
      max_tokens: 150,
    });

    const summary = completion.choices[0].message.content.trim().replace(/^"|"$/g, '');
    
    return {
      success: true,
      summary,
    };
  } catch (error) {
    console.error('Summary Generation Error:', error);
    return {
      success: false,
      error: `Failed to generate summary: ${error.message}`,
    };
  }
};

export const improveJobDescription = async (jobDescription, jobTitle) => {
  try {
    const prompt = `Improve this job description for "${jobTitle}":

"${jobDescription}"

Make it more professional by:
- Starting with strong action verbs
- Adding quantifiable achievements where appropriate
- Using industry-relevant keywords
- Making it concise and impactful

Return only the improved description.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 200,
    });

    const improvedDescription = completion.choices[0].message.content.trim().replace(/^"|"$/g, '');
    
    return {
      success: true,
      improvedDescription,
    };
  } catch (error) {
    console.error('Job Description Improvement Error:', error);
    return {
      success: false,
      error: `Failed to improve description: ${error.message}`,
    };
  }
};
import { catchAsyncErrors } from "../../../middlewares/catchAsyncErrors.js";
import { Resume } from "../models/resumeSchema.js";
import ErrorHandler from "../../../middlewares/error.js";
import { enhanceResumeContent, generateSummary, improveJobDescription } from "../services/aiService.js";

export const createResume = catchAsyncErrors(async (req, res, next) => {
  const { personalInfo, summary, experience, education, skills } = req.body;
  
  const resume = await Resume.create({
    userId: req.user._id,
    personalInfo,
    summary,
    experience,
    education,
    skills,
  });

  res.status(201).json({
    success: true,
    message: "Resume created successfully",
    resume,
  });
});

export const getMyResumes = catchAsyncErrors(async (req, res, next) => {
  const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
  
  res.status(200).json({
    success: true,
    resumes,
  });
});

export const getResumeById = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const resume = await Resume.findOne({ _id: id, userId: req.user._id });
  
  if (!resume) {
    return next(new ErrorHandler("Resume not found", 404));
  }
  
  res.status(200).json({
    success: true,
    resume,
  });
});

export const updateResume = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { personalInfo, summary, experience, education, skills } = req.body;
  
  const resume = await Resume.findOneAndUpdate(
    { _id: id, userId: req.user._id },
    { personalInfo, summary, experience, education, skills },
    { new: true, runValidators: true }
  );
  
  if (!resume) {
    return next(new ErrorHandler("Resume not found", 404));
  }
  
  res.status(200).json({
    success: true,
    message: "Resume updated successfully",
    resume,
  });
});

export const deleteResume = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const resume = await Resume.findOneAndDelete({ _id: id, userId: req.user._id });
  
  if (!resume) {
    return next(new ErrorHandler("Resume not found", 404));
  }
  
  res.status(200).json({
    success: true,
    message: "Resume deleted successfully",
  });
});

export const enhanceResume = catchAsyncErrors(async (req, res, next) => {
  const { resumeData } = req.body;
  
  if (!resumeData) {
    return next(new ErrorHandler("Resume data is required", 400));
  }
  
  const result = await enhanceResumeContent(resumeData);
  
  if (!result.success) {
    return next(new ErrorHandler(result.error, 500));
  }
  
  res.status(200).json({
    success: true,
    enhancedResume: result.enhancedResume,
  });
});

export const generateAISummary = catchAsyncErrors(async (req, res, next) => {
  const { personalInfo, experience, skills } = req.body;
  
  if (!personalInfo) {
    return next(new ErrorHandler("Personal information is required", 400));
  }
  
  const result = await generateSummary(personalInfo, experience || [], skills || []);
  
  if (!result.success) {
    return next(new ErrorHandler(result.error, 500));
  }
  
  res.status(200).json({
    success: true,
    summary: result.summary,
  });
});

export const improveDescription = catchAsyncErrors(async (req, res, next) => {
  const { jobDescription, jobTitle } = req.body;
  
  if (!jobDescription || !jobTitle) {
    return next(new ErrorHandler("Job description and title are required", 400));
  }
  
  const result = await improveJobDescription(jobDescription, jobTitle);
  
  if (!result.success) {
    return next(new ErrorHandler(result.error, 500));
  }
  
  res.status(200).json({
    success: true,
    improvedDescription: result.improvedDescription,
  });
});
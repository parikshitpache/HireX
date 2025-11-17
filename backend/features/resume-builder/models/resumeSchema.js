import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  personalInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    location: { type: String },
  },
  summary: { type: String },
  experience: [{
    company: { type: String },
    position: { type: String },
    duration: { type: String },
    description: { type: String },
  }],
  education: [{
    institution: { type: String },
    degree: { type: String },
    year: { type: String },
  }],
  skills: [{ type: String }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

resumeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export const Resume = mongoose.model("Resume", resumeSchema);
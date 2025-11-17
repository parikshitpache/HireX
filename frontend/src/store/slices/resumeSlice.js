import { createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axiosConfig";

const resumeSlice = createSlice({
  name: "resume",
  initialState: {
    loading: false,
    resumes: [],
    currentResume: null,
    error: null,
    aiLoading: false,
  },
  reducers: {
    resumeRequest(state) {
      state.loading = true;
      state.error = null;
    },
    resumeSuccess(state, action) {
      state.loading = false;
      state.error = null;
    },
    resumeFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    aiRequest(state) {
      state.aiLoading = true;
      state.error = null;
    },
    aiSuccess(state) {
      state.aiLoading = false;
      state.error = null;
    },
    aiFailed(state, action) {
      state.aiLoading = false;
      state.error = action.payload;
    },
    clearErrors(state) {
      state.error = null;
    },
  },
});

export const enhanceWithAI = (resumeData) => async (dispatch, getState) => {
  dispatch(resumeSlice.actions.aiRequest());
  try {
    console.log('Enhancing resume with data:', resumeData);
    const response = await axiosInstance.post('/resume/enhanceWithAI', { resumeData });
    console.log('Enhancement response:', response.data);
    dispatch(resumeSlice.actions.aiSuccess());
    return response.data;
  } catch (error) {
    console.error('Enhancement error:', error.response?.data || error.message);
    const errorMessage = error.response?.data?.message || error.message || 'Failed to enhance resume';
    dispatch(resumeSlice.actions.aiFailed(errorMessage));
    throw error;
  }
};

export const generateAISummary = (personalInfo, experience, skills) => async (dispatch, getState) => {
  dispatch(resumeSlice.actions.aiRequest());
  try {
    console.log('Generating summary with:', { personalInfo, experience, skills });
    const response = await axiosInstance.post('/resume/generateSummary', {
      personalInfo, experience, skills
    });
    console.log('Summary response:', response.data);
    dispatch(resumeSlice.actions.aiSuccess());
    return response.data;
  } catch (error) {
    console.error('Summary error:', error.response?.data || error.message);
    const errorMessage = error.response?.data?.message || error.message || 'Failed to generate summary';
    dispatch(resumeSlice.actions.aiFailed(errorMessage));
    throw error;
  }
};

export const improveJobDescription = (jobDescription, jobTitle) => async (dispatch) => {
  dispatch(resumeSlice.actions.aiRequest());
  try {
    const response = await axiosInstance.post('/resume/improveText', {
      jobDescription, jobTitle
    });
    dispatch(resumeSlice.actions.aiSuccess());
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to improve description';
    dispatch(resumeSlice.actions.aiFailed(errorMessage));
    throw error;
  }
};

export const clearResumeErrors = () => (dispatch) => {
  dispatch(resumeSlice.actions.clearErrors());
};

export default resumeSlice.reducer;
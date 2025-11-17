// Feature flags configuration
export const FEATURE_FLAGS = {
  RESUME_BUILDER: true, // Set to false to disable the feature
};

export const isFeatureEnabled = (featureName) => {
  return FEATURE_FLAGS[featureName] || false;
};
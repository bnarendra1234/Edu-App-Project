import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: {
    name: '',
    email: '',
    avatar: '',
    role: '',
  },
  progress: {
    completedCourses: [],
    currentCourses: [],
    achievements: [],
    certifications: [],
  },
  preferences: {
    interests: [],
    difficulty: 'beginner',
    notifications: true,
  },
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    updateProgress: (state, action) => {
      state.progress = { ...state.progress, ...action.payload };
    },
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    addCompletedCourse: (state, action) => {
      state.progress.completedCourses.push(action.payload);
    },
    addAchievement: (state, action) => {
      state.progress.achievements.push(action.payload);
    },
    addCertification: (state, action) => {
      state.progress.certifications.push(action.payload);
    },
  },
});

export const {
  updateProfile,
  updateProgress,
  updatePreferences,
  addCompletedCourse,
  addAchievement,
  addCertification,
} = userSlice.actions;

export default userSlice.reducer; 
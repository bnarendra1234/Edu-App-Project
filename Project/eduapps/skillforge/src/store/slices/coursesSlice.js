import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courses: [],
  categories: [],
  currentCourse: null,
  loading: false,
  error: null,
  filters: {
    category: null,
    difficulty: null,
    search: '',
  },
};

export const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setCourses: (state, action) => {
      state.courses = action.payload;
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
    setCurrentCourse: (state, action) => {
      state.currentCourse = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    updateFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    addCourse: (state, action) => {
      state.courses.push(action.payload);
    },
    updateCourse: (state, action) => {
      const index = state.courses.findIndex(course => course.id === action.payload.id);
      if (index !== -1) {
        state.courses[index] = action.payload;
      }
    },
  },
});

export const {
  setCourses,
  setCategories,
  setCurrentCourse,
  setLoading,
  setError,
  updateFilters,
  addCourse,
  updateCourse,
} = coursesSlice.actions;

export default coursesSlice.reducer; 
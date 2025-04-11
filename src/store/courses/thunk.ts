import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCourses } from 'src/services';

export const fetchCoursesThunk = createAsyncThunk('courses/fetch', async () => {
	return fetchCourses();
});

export const addCourseThunk = createAsyncThunk('courses/fetch', async () => {
	return fetchCourses();
});

import { CourseDataType } from 'src/types/CourseData';
import { createSlice } from '@reduxjs/toolkit';
import {
	addCourseThunk,
	deleteCourseThunk,
	editCourseThunk,
	fetchCoursesThunk,
} from './thunk';

export const coursesInitialState = [] as CourseDataType[];

const coursesSlice = createSlice({
	name: 'courses',
	initialState: coursesInitialState,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchCoursesThunk.fulfilled, (state, action) => {
			return action.payload;
		});
		builder.addCase(deleteCourseThunk.fulfilled, (state, action) => {
			return state.filter((course) => course.id !== action.payload);
		});
		builder.addCase(addCourseThunk.fulfilled, (state, action) => {
			return [...state, action.payload];
		});
		builder.addCase(editCourseThunk.fulfilled, (state, action) => {
			return state.map((course) =>
				course.id === action.payload.id ? action.payload : course
			);
		});
	},
});

export default coursesSlice.reducer;

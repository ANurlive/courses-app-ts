import { createAsyncThunk } from '@reduxjs/toolkit';
import {
	addCourse,
	deleteCourse,
	editCourse,
	fetchCourses,
} from 'src/services';
import { CourseDataType } from 'src/types/CourseData';

export const fetchCoursesThunk = createAsyncThunk('courses/fetch', async () => {
	return fetchCourses();
});

export const deleteCourseThunk = createAsyncThunk(
	'courses/deleteCourse',
	async (courseId: string) => {
		return deleteCourse(courseId);
	}
);

export const addCourseThunk = createAsyncThunk(
	'courses/addCourse',
	async (course: {
		title: string;
		description: string;
		duration: number;
		authors: string[];
	}) => {
		return addCourse(course);
	}
);

export const editCourseThunk = createAsyncThunk(
	'courses/editCourse',
	async (course: {
		title: string;
		description: string;
		duration: number;
		authors: string[];
		id: string;
	}) => {
		return editCourse(course);
	}
);

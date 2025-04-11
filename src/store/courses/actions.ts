import { CourseDataType } from 'src/types/CourseData';
import { CoursesActionType } from './types';

export const saveCourses = (courseList: CourseDataType[]) => ({
	type: CoursesActionType.SAVE_COURSES,
	payload: courseList,
});

export const addCourse = (course: CourseDataType) => ({
	type: CoursesActionType.ADD_COURSE,
	payload: course,
});

export const deleteCourse = (course: CourseDataType) => ({
	type: CoursesActionType.DELETE_COURSE,
	payload: course,
});

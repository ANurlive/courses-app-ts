import { CourseDataType } from 'src/types/CourseData';

export const enum CoursesActionType {
	SAVE_COURSES = 'SAVE_COURSES',
	ADD_COURSE = 'ADD_COURSE',
	DELETE_COURSE = 'DELETE_COURSES',
}

interface SaveCourses {
	type: CoursesActionType.SAVE_COURSES;
	payload: CourseDataType[];
}

interface AddCourse {
	type: CoursesActionType.ADD_COURSE;
	payload: CourseDataType;
}

interface DeleteCourse {
	type: CoursesActionType.DELETE_COURSE;
	payload: CourseDataType;
}

export type CoursesAction = SaveCourses | AddCourse | DeleteCourse;

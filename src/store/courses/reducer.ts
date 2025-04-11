import { CourseDataType } from 'src/types/CourseData';

import { CoursesActionType, CoursesAction } from './types';
import { createSlice } from '@reduxjs/toolkit';
import { fetchCoursesThunk } from './thunk';

export const coursesInitialState = [] as CourseDataType[];

// export const coursesReducer = (
// 	state = coursesInitialState,
// 	action: CoursesAction
// ) => {
// 	switch (action.type) {
// 		case CoursesActionType.SAVE_COURSES:
// 			return action.payload;
// 		case CoursesActionType.ADD_COURSE:
// 			return [...state, action.payload];
// 		case CoursesActionType.DELETE_COURSE:
// 			return action.payload;
// 		default:
// 			return state;
// 	}
// };

const coursesSlice = createSlice({
	name: 'courses',
	initialState: coursesInitialState,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchCoursesThunk.fulfilled, (state, action) => {
			return action.payload;
		});
	},
});

export default coursesSlice.reducer;

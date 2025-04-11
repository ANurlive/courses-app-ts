import { combineReducers, configureStore } from '@reduxjs/toolkit';

import coursesReducer from './courses/reducer';
import { AuthorType, CourseDataType } from 'src/types/CourseData';
import { UserType } from './user/types';
import authorsReducer from './authors/reducer';
import userReducer from './user/reducer';

export type RootState = {
	user: UserType;
	courses: CourseDataType[];
	authors: AuthorType[];
};

const rootReducer = combineReducers({
	courses: coursesReducer,
	authors: authorsReducer,
	user: userReducer,
});

const store = configureStore({
	reducer: rootReducer,
});
export type StoreDispatch = typeof store.dispatch;

export default store;

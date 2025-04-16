import { AuthorType } from 'src/types/CourseData';
import { addAuthorThunk, fetchAuthorsThunk } from './thunk';
import { createSlice } from '@reduxjs/toolkit';

const initialAuthorsState = [] as AuthorType[];

// export const authorsReducer = (
// 	state = initialAuthorsState,
// 	action: AuthorsAction
// ) => {
// 	switch (action.type) {
// 		case AuthorsActionType.SAVE_AUTHORS:
// 			return action.payload;
// 		case AuthorsActionType.ADD_AUTHOR:
// 			return [...state, action.payload];
// 		case AuthorsActionType.DELETE_AUTHOR:
// 			return state.filter(({ id }) => id !== action.payload);
// 		default:
// 			return state;
// 	}
// };

const authorsSlice = createSlice({
	name: 'authors',
	initialState: initialAuthorsState,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchAuthorsThunk.fulfilled, (state, action) => {
			return action.payload;
		});
		builder.addCase(addAuthorThunk.fulfilled, (state, action) => {
			return [...state, action.payload];
		});
	},
});

export default authorsSlice.reducer;

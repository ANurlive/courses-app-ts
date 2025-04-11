import { createSlice } from '@reduxjs/toolkit';
import { fetchUserDataThunk, loginThunk, logoutThunk } from './thunk';

const initialUserState = {
	isAuth: false,
	name: '',
	email: '',
	token: '',
	role: '',
};

const userSlice = createSlice({
	name: 'user',
	initialState: initialUserState,
	reducers: {
		//этот экшн для случая, когда при перезагрузке статус авторизованности пользователя
		// не пропадал, восстанавливаю состояние с помощью localStorage
		loginActionCreator: (state, action) => {
			return { ...state, ...action.payload };
		},
	},
	extraReducers: (builder) => {
		builder.addCase(loginThunk.fulfilled, (state, action) => {
			return { ...state, ...action.payload };
		});
		builder.addCase(fetchUserDataThunk.fulfilled, (state, action) => {
			return { ...state, ...action.payload };
		});
		builder.addCase(logoutThunk.fulfilled, () => initialUserState);
	},
});

export default userSlice.reducer;
export const { loginActionCreator } = userSlice.actions;

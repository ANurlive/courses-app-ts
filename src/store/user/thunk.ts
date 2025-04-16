import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUserData, login, logout } from 'src/services';
import { LoginFormData } from 'src/types/FormData';

export const loginThunk = createAsyncThunk(
	'user/login',
	async (data: Partial<LoginFormData>) => {
		return login(data);
	}
);

export const fetchUserDataThunk = createAsyncThunk(
	'user/getUserData',
	async () => {
		return fetchUserData();
	}
);

export const logoutThunk = createAsyncThunk(
	'user/logout',
	async (callback: () => void) => {
		return logout(callback);
	}
);

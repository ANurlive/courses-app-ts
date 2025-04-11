import { UserActionType, UserType } from './types';

export const saveUser = (user: UserType) => ({
	type: UserActionType.SAVE_USER,
	payload: user,
});

export const changeUserStatus = (isAuth: boolean) => ({
	type: UserActionType.SAVE_USER,
	payload: isAuth,
});

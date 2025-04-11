export type UserType = {
	isAuth: boolean;
	name: string;
	email: string;
	token: string;
	role: string;
};

export const enum UserActionType {
	CHANGE_USER_STATUS = 'CHANGE_USER_STATUS',
	SAVE_USER = 'SAVE_USER',
}
interface changeUserStatus {
	type: UserActionType.CHANGE_USER_STATUS;
	payload: boolean;
}
interface saveUser {
	type: UserActionType.SAVE_USER;
	payload: UserType;
}

export type UserAction = changeUserStatus | saveUser;

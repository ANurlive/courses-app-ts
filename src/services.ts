import { UserType } from './store/user/types';
import { LoginFormData, RegisterFormData } from './types/FormData';

export const fetchCourses = async () => {
	const response = await fetch('http://localhost:4000/courses/all');
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const addCourse = async (course: {
	title: string;
	description: string;
	duration: number;
	authors: string[];
}) => {
	const response = await fetch('http://localhost:4000/courses/add', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json',
		},
		body: JSON.stringify(course),
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const fetchAuthors = async () => {
	const response = await fetch('http://localhost:4000/authors/all');
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const login = async (data: Partial<LoginFormData>) => {
	const response = await fetch('http://localhost:4000/login', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json',
		},
		body: JSON.stringify(data),
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	localStorage.setItem('token', result.result);
	localStorage.setItem('isAuth', 'true');
	localStorage.setItem('userName', result.user.name);

	const user: Partial<UserType> = {
		isAuth: true,
		token: result.result,
		name: result.name,
	};
	return user;
};

export const register = async (userData: RegisterFormData) => {
	const response = await fetch('http://localhost:4000/register', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json',
		},
		body: JSON.stringify(userData),
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result;
};

export const fetchUserData = async () => {
	const response = await fetch('http://localhost:4000/users/me', {
		headers: {
			Authorization: localStorage.getItem('token'),
		},
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const logout = async () => {
	console.log('logout start');
	const response = await fetch('http://localhost:4000/logout', {
		method: 'DELETE',
		headers: {
			Authorization: localStorage.getItem('token'),
		},
	});
	if (!response.ok) {
		throw new Error(`FETCH FAILED ${response.status}`);
	}
	const result = await response.json();
	localStorage.removeItem('token');
	localStorage.removeItem('isAuth');
	localStorage.removeItem('userName');
	console.log(result);
	console.log('logot end');
	return result.result;
};

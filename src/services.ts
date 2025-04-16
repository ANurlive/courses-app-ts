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
			Authorization: localStorage.getItem('token'),
		},
		body: JSON.stringify(course),
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const editCourse = async (course: {
	title: string;
	description: string;
	duration: number;
	authors: string[];
	id: string;
}) => {
	const data = {
		title: course.title,
		description: course.description,
		duration: course.duration,
		authors: course.authors,
	};
	const response = await fetch(`http://localhost:4000/courses/${course.id}`, {
		method: 'PUT',
		headers: {
			'Content-type': 'application/json',
			Authorization: localStorage.getItem('token'),
		},
		body: JSON.stringify(data),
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
	localStorage.setItem('role', result.result.role);
	return result.result;
};

export const logout = async (callback: () => void) => {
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
	//в данном запросе возвращется ответ с пустым body, поэтому можем ничего не возвращать
	console.log(response);
	localStorage.removeItem('token');
	localStorage.removeItem('isAuth');
	localStorage.removeItem('userName');
	callback();
	console.log('logot end');
};

export const deleteCourse = async (courseId: string) => {
	const response = await fetch(`http://localhost:4000/courses/${courseId}`, {
		method: 'DELETE',
		headers: {
			Authorization: localStorage.getItem('token'),
		},
	});

	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	return courseId;
};

export const addAuthor = async (name: string) => {
	const response = await fetch('http://localhost:4000/authors/add', {
		method: 'POST',
		headers: {
			'Content-type': 'application/json',
			Authorization: localStorage.getItem('token'),
		},
		body: JSON.stringify({ name: name }),
	});
	if (!response.ok) {
		throw new Error(`${response.status}`);
	}
	const result = await response.json();
	return result.result;
};

export const getCourse = async (id: string) => {
	try {
		const responseCourse = await fetch(`http://localhost:4000/courses/${id}`);
		if (!responseCourse.ok) {
			throw new Error(`${responseCourse.status}`);
		}
		const result = await responseCourse.json();
		const targetCourse = await result.result;
		try {
			const responseAuthors = await fetch(
				`http://localhost:4000/courses/${id}`
			);
			if (!responseAuthors.ok) {
				throw new Error(`${responseCourse.status}`);
			}
			const result2 = await responseAuthors.json();
			const authors = await result2.result;
			return { targetCourse, authors };
		} catch (error) {
			console.log(error);
		}
	} catch (error) {
		console.log(error);
	}
};

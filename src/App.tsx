import React, { useEffect } from 'react';
import './App.css';

import Registration from './components/Registration/Registration';
import Login from './components/Login/Login';

import Courses from './components/Courses/Courses';
import { Routes, Route, Navigate } from 'react-router-dom';
import CourseForm from './components/CourseForm/CourseForm';
import CourseInfo from './components/CourseInfo/CourseInfo';
import Layout from './components/Layout/Layout';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import { useDispatch } from 'react-redux';
import { StoreDispatch } from './store/rootReducer';
import { loginActionCreator } from './store/user/reducer';

function App() {
	const dispatch = useDispatch<StoreDispatch>();
	useEffect(() => {
		const isAuth = localStorage.getItem('isAuth');
		const token = localStorage.getItem('token');
		const name = localStorage.getItem('userName');
		if (isAuth === 'true' && token && name) {
			dispatch(loginActionCreator({ isAuth, token, name }));
		}
	}, []);

	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Navigate to='/courses' />} />
				<Route path='/login' element={<Login />} />
				<Route path='/registration' element={<Registration />} />
				<Route
					path='/courses/add'
					element={
						<PrivateRoute>
							<CourseForm />
						</PrivateRoute>
					}
				/>
				<Route path='/courses' element={<Courses />} />
				<Route path='/courses/:courseId' element={<CourseInfo />} />
			</Route>
		</Routes>
	);
}

export default App;

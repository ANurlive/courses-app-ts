import React from 'react';
import './App.css';

import Registration from './components/Registration/Registration';
import Login from './components/Login/Login';

import Courses from './components/Courses/Courses';
import { Routes, Route } from 'react-router-dom';
import CreateCourse from './components/CreateCourse/CreateCourse';
import CourseInfo from './components/CourseInfo/CourseInfo';

function App() {
	return (
		<Routes>
			<Route path='/login' element={<Login />} />
			<Route path='/registration' element={<Registration />} />
			{/* <Route path='/' element={<Courses />} /> */}
			<Route path='/courses' element={<Courses />} />
			<Route path='/courses/add' element={<CreateCourse />} />
			<Route path='/courses' element={<Courses />} />
			<Route path='/courses/:courseId' element={<CourseInfo />} />
		</Routes>

		// <div className='main-container'>
		// 	<Header />
		// 	<div style={{ display: 'flex', gap: 12 }}>
		// 		<Button buttonType='button'>Show course</Button>
		// 		<Button content='edit' buttonType='button' />
		// 		<Button content='trash' buttonType='button' />
		// 	</div>
		// 	<CourseCard id='b5630fdd-7bf7-4d39-b75a-2b5906fd0916' />
		// 	<CourseInfo id='de5aaa59-90f5-4dbc-b8a9-aaf205c551ba' />
		// 	<SearchBar />
		// 	<Input
		// 		inputType='text'
		// 		placeholderText='Input text'
		// 		labelId='nameinput'
		// 		labelText='Name'
		// 	/>
		// 	<Registration />
		// 	<Login />
		// 	<CreateCourse />
		// 	<Courses />
		// </div>
	);
}

export default App;

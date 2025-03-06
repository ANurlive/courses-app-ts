import React from 'react';
import './App.css';
import { Button } from './components/Button/Button';
import CourseInfo from './components/CourseInfo/CourseInfo';

function App() {
	return (
		<div className='main-container'>
			<Button>Hello</Button>
			<CourseInfo id='de5aaa59-90f5-4dbc-b8a9-aaf205c551ba' />
		</div>
	);
}

export default App;

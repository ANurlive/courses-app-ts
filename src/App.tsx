import React from 'react';
import './App.css';
import { Button } from './components/Button/Button';
import CourseInfo from './components/CourseInfo/CourseInfo';
import { Header } from './components/Header/Header';
import { CourseCard } from './components/Courses/components/CourseCard/CourseCard';
import SearchBar from './components/Courses/components/SearchBar/SearchBar';

function App() {
	return (
		<div className='main-container'>
			<Header />
			<div style={{ display: 'flex', gap: 12 }}>
				<Button>Show course</Button>
				<Button content='edit' />
				<Button content='trash' />
			</div>
			<CourseCard id='b5630fdd-7bf7-4d39-b75a-2b5906fd0916' />
			<CourseInfo id='de5aaa59-90f5-4dbc-b8a9-aaf205c551ba' />
			<SearchBar />
		</div>
	);
}

export default App;

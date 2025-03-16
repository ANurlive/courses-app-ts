import React from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import { Button } from '../Button/Button';
import styles from './Courses.module.css';
import { mockedCoursesList } from 'src/constants';
import { CourseCard } from './components/CourseCard/CourseCard';

const CourseList: React.FC = () => {
	return (
		<ul>
			{mockedCoursesList.map((course) => (
				<li key={course.id}>
					<CourseCard id={course.id} />
				</li>
			))}
		</ul>
	);
};

const Courses = () => {
	return (
		<div className={styles.courses}>
			<SearchBar />
			<Button buttonType='button'>Add new course</Button>
			<CourseList />
		</div>
	);
};

export default Courses;

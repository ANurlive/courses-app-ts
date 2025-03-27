import React, { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import { Button } from '../Button/Button';
import styles from './Courses.module.css';
import { mockedCoursesList } from 'src/constants';
import { CourseCard } from './components/CourseCard/CourseCard';
import { useAuth } from 'src/AuthContext';
import { debounce } from 'lodash';
import { Header } from '../Header/Header';
import { useNavigate } from 'react-router-dom';

const CourseList: React.FC<{ inputValue: string }> = ({ inputValue }) => {
	const changeableCourseList = [...mockedCoursesList];
	let filteredList = changeableCourseList;

	if (inputValue !== '') {
		filteredList = changeableCourseList.filter(({ title, id }) => {
			return (
				title.toLowerCase().includes(inputValue.toLowerCase()) ||
				id.toLowerCase().includes(inputValue.toLowerCase())
			);
		});
	}

	return (
		<ul className={styles.courseList}>
			{filteredList.map((course) => (
				<li key={course.id}>
					<CourseCard id={course.id} />
				</li>
			))}
		</ul>
	);
};

const Courses = () => {
	const { isAuthenticated } = useAuth();
	const [inputValue, setInputValue] = useState<string>('');
	const navigate = useNavigate();
	const handleSearch = debounce((query: string) => {
		setInputValue(query);
	}, 1000);

	const changeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		handleSearch(value);
	};
	const handleClickAddCourse = () => {
		navigate('./add');
	};
	return (
		<div className='container-wide'>
			<Header className={styles.header} />
			<div className={`${styles.courses} container`}>
				<div className={styles.searchBarContainer}>
					<SearchBar changeHandler={changeHandler} />
					{isAuthenticated ? (
						<Button
							buttonType='button'
							className={styles.addNewCourseButton}
							onClickhandler={handleClickAddCourse}
						>
							Add new course
						</Button>
					) : null}
				</div>

				<CourseList inputValue={inputValue} />
			</div>
		</div>
	);
};

export default Courses;

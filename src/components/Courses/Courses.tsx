import React, { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import { Button } from '../Button/Button';
import styles from './Courses.module.css';
import { CourseCard } from './components/CourseCard/CourseCard';
import { debounce } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, StoreDispatch } from 'src/store/rootReducer';
import { fetchAuthorsThunk } from 'src/store/authors/thunk';
import { fetchCoursesThunk } from 'src/store/courses/thunk';
import { fetchUserDataThunk } from 'src/store/user/thunk';
// import EmptyCourseList from '../EmptyCourseList/EmptyCourseList';

const CourseList: React.FC<{ inputValue?: string }> = ({ inputValue }) => {
	const courses = useSelector((state: RootState) => state.courses);

	const dispatch = useDispatch<StoreDispatch>();

	let filteredList = [...courses];

	useEffect(() => {
		dispatch(fetchAuthorsThunk());
		dispatch(fetchCoursesThunk());
	}, [dispatch]);

	if (inputValue !== '' && courses.length !== 0) {
		filteredList = courses.filter(({ title, id }) => {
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
	// const courses = useSelector((state: RootState) => state.courses);
	const { isAuth } = useSelector((state: RootState) => state.user);
	const [inputValue, setInputValue] = useState<string>('');
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();

	useEffect(() => {
		if (localStorage.getItem('token')) {
			dispatch(fetchUserDataThunk());
		}
	}, []);

	// useEffect(() => {
	// 	if (courses.length === 0) return <EmptyCourseList />;
	// }, [courses]);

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
		<div className={`${styles.courses} container`}>
			<div className={styles.searchBarContainer}>
				<SearchBar changeHandler={changeHandler} />
				{isAuth && (
					<Button
						buttonType='button'
						className={styles.addNewCourseButton}
						onClickhandler={handleClickAddCourse}
					>
						Add new course
					</Button>
				)}
			</div>

			<CourseList inputValue={inputValue} />
		</div>
	);
};

export default Courses;

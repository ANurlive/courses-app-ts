import React from 'react';
import { Button } from '../Button/Button';
import styles from './EmptyCourseList.module.css';
import { useSelector } from 'react-redux';
import { RootState } from 'src/store/rootReducer';
import { useNavigate } from 'react-router-dom';

const EmptyCourseList: React.FC = () => {
	const { role } = useSelector((state: RootState) => state.user);
	const isAdmin = role === 'admin';
	const navigate = useNavigate();
	return (
		<div className={`container ${styles.emptyCourseList}`}>
			<h1>Your List Is Empty</h1>
			<p>Please use ’Add New Course’ button to add your first course</p>
			{isAdmin ? (
				<Button onClickhandler={() => navigate('/courses/add')}>
					Add new course
				</Button>
			) : (
				<p style={{ color: 'red' }}>
					You don't have permissions to create a course. Please log in as ADMIN
				</p>
			)}
		</div>
	);
};

export default EmptyCourseList;

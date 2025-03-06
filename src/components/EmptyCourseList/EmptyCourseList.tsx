import React from 'react';
import { Button } from '../Button/Button';
import styles from './EmptyCourseList.module.css';

const EmptyCourseList: React.FC = () => {
	return (
		<div className={styles.emptyCourseList}>
			<h1>Your List Is Empty</h1>
			<p>Please use ’Add New Course’ button to add your first course</p>
			<Button>Add new course</Button>
		</div>
	);
};

export default EmptyCourseList;

import React from 'react';
import styles from './CourseCard.module.css';
import { mockedCoursesList, mockedAuthorsList } from '../../../../constants';
import { Button } from 'src/components/Button/Button';
import {
	CourseDataType,
	AuthorType,
	CourseCardPropsType,
} from '../../../../types/CourseData';
import convertMinsToHours from 'src/helpers/getCourseDuration';
import formatCreationDate from 'src/helpers/formatCreationDate';
import { useAuth } from 'src/AuthContext';
import { useNavigate } from 'react-router-dom';

export const CourseCard: React.FC<CourseCardPropsType> = ({ id }) => {
	const targetCourse: CourseDataType = mockedCoursesList.find(
		(course: CourseDataType) => course.id === id
	);
	const authors: string = targetCourse.authors
		.map(
			(authorID) =>
				mockedAuthorsList.find((author: AuthorType) => {
					return author.id === authorID;
				}).name
		)
		.join(', ');
	const { isAuthenticated } = useAuth();
	console.log(isAuthenticated);
	const navigate = useNavigate();
	const handleCardButtonsClick = (
		event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>
	) => {
		console.dir(event.currentTarget.dataset.courseId);
		navigate(`/courses/${event.currentTarget.dataset.courseId}`);
	};
	return (
		<div
			className={styles.courseCard}
			data-course-id={id}
			onClick={handleCardButtonsClick}
		>
			<h3 className={styles.courseCard__title}>{targetCourse.title}</h3>
			<div className={styles.courseCard__info}>
				<div className={styles.courseCard__description}>
					{targetCourse.description}
				</div>
				<div className={styles.courseCard__interaction}>
					<div className={styles['courseCard__interaction-data']}>
						<span className={styles['courseCard__interaction-data-authors']}>
							<b>Authors: </b>
							{authors}
						</span>
						<span>
							<b>Duration: </b>
							{convertMinsToHours(targetCourse.duration)}
						</span>
						<span>
							<b>Created: </b>
							{formatCreationDate(targetCourse.creationDate)}
						</span>
					</div>
					<div className={styles['courseCard__interaction-buttons']}>
						<Button
							buttonType='button'
							className={styles['courseCard__interaction-textButton']}
						>
							Show course
						</Button>
						{isAuthenticated ? (
							<div className={styles.buttonsForUsers}>
								<Button content='trash' buttonType='button' />
								<Button content='edit' buttonType='button' />
							</div>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
};

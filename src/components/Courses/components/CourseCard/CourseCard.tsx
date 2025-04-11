import React from 'react';
import styles from './CourseCard.module.css';
import { Button } from 'src/components/Button/Button';
import {
	CourseDataType,
	AuthorType,
	CourseCardPropsType,
} from '../../../../types/CourseData';
import convertMinsToHours from 'src/helpers/getCourseDuration';
import formatCreationDate from 'src/helpers/formatCreationDate';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'src/store/rootReducer';

export const CourseCard: React.FC<CourseCardPropsType> = ({ id }) => {
	const courses = useSelector((state: RootState) => state.courses);
	const authors = useSelector((state: RootState) => state.authors);
	let targetCourse: CourseDataType, courseAuthors: string;

	if (courses.length !== 0) {
		targetCourse = courses.find((course: CourseDataType) => course.id === id);
	}
	if (authors.length !== 0) {
		courseAuthors = targetCourse.authors
			.map(
				(authorID) =>
					authors.find((author: AuthorType) => {
						return author.id === authorID;
					}).name
			)
			.join(', ');
	}

	if (!targetCourse) return null;

	const { role } = useSelector((state: RootState) => state.user);
	const isAdmin = role === 'admin';

	const navigate = useNavigate();
	const handleCardButtonsClick = (
		event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>
	) => {
		console.dir(event.currentTarget.dataset.courseId);
		navigate(`/courses/${event.currentTarget.dataset.courseId}`);
	};
	return (
		<div className={styles.courseCard} data-course-id={id}>
			<h3 className={styles.courseCard__title}>{targetCourse.title}</h3>
			<div className={styles.courseCard__info}>
				<div className={styles.courseCard__description}>
					{targetCourse.description}
				</div>
				<div className={styles.courseCard__interaction}>
					<div className={styles['courseCard__interaction-data']}>
						<span className={styles['courseCard__interaction-data-authors']}>
							<b>Authors: </b>
							{courseAuthors}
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
							onClickhandler={handleCardButtonsClick}
						>
							Show course
						</Button>
						{isAdmin && (
							<div className={styles.buttonsForUsers}>
								<Button
									content='trash'
									buttonType='button'
									onClickhandler={() =>
										navigate('/courses/add', {
											state: { course: targetCourse },
										})
									}
								/>
								<Button content='edit' buttonType='button' />
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

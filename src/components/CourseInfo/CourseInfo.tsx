import React from 'react';
import { mockedCoursesList, mockedAuthorsList } from 'src/constants';
import styles from './CourseInfo.module.css';
import { CourseDataType, AuthorType } from '../../types/CourseData';
import formatCreationDate from 'src/helpers/formatCreationDate';
import convertMinsToHours from 'src/helpers/getCourseDuration';
import { Button } from '../Button/Button';
import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '../Header/Header';

const CourseInfo: React.FC<CourseDataType> = () => {
	const { courseId: id } = useParams<{ courseId: string }>();
	const navigate = useNavigate();
	// useMemo
	let targetCourse: CourseDataType = mockedCoursesList.find(
		(course: CourseDataType) => course.id === id
	);
	//useMemo
	let authors: string = targetCourse.authors
		.map(
			(authorID) =>
				mockedAuthorsList.find((author: AuthorType) => {
					return author.id === authorID;
				}).name
		)
		.join(', ');
	const handleBackButton = () => {
		navigate(-1);
	};
	return (
		<div className='container-wide'>
			<Header className={styles.header} />
			<div className='container'>
				<div className={styles.courseInfo}>
					<h1>{targetCourse.title}</h1>
					<div className={styles.courseInfo__card}>
						<div className={styles['courseInfo__card-desc']}>
							<h3>Description:</h3>
							<br />
							<p className={styles['courseInfo__card-desc-text']}>
								{targetCourse.description}
							</p>
						</div>
						<div className={styles.vertLine}></div>
						<div className={styles['courseInfo__card-data']}>
							<span>
								<span>
									<b>ID: </b>
								</span>
								{id}
							</span>
							<span>
								<span>
									<b>Duration: </b>
								</span>
								{convertMinsToHours(targetCourse.duration)}
							</span>
							<span>
								<span>
									<b>Created: </b>
								</span>
								{formatCreationDate(targetCourse.creationDate)}
							</span>
							<span>
								<span>
									<b>Authors: </b>
								</span>
								{authors}
							</span>
						</div>
					</div>
					<Button buttonType='button' onClickhandler={handleBackButton}>
						Back
					</Button>
				</div>
			</div>
		</div>
	);
};

export default CourseInfo;

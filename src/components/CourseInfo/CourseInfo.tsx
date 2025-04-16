import React, { useEffect, useState } from 'react';
import styles from './CourseInfo.module.css';
import { AuthorType } from '../../types/CourseData';
import formatCreationDate from 'src/helpers/formatCreationDate';
import convertMinsToHours from 'src/helpers/getCourseDuration';
import { Button } from '../Button/Button';
import { useNavigate, useParams } from 'react-router-dom';
import { getCourse } from 'src/services';

const CourseInfo: React.FC = () => {
	const { courseId: id } = useParams<{ courseId: string }>();
	const navigate = useNavigate();
	const initialState = {
		course: {
			id: '',
			title: '',
			description: '',
			creationDate: '',
			duration: 0,
			authors: [],
		},
		authors: [],
	};
	const [courseData, setCourseData] = useState(initialState);
	const updateState = async () => {
		const { targetCourse, authors } = await getCourse(id);
		setCourseData({ course: targetCourse, authors: authors });
	};
	useEffect(() => {
		updateState();
	}, []);

	let targetCourse = courseData.course;
	let allAuthors = courseData.authors;
	let authors = '';

	if (allAuthors !== undefined) {
		authors = targetCourse.authors
			.map((authorID) => {
				const found = allAuthors?.find(
					(author: AuthorType) => author.id === authorID
				);
				return found ? found.name : '';
			})
			.join(', ');
	}

	const handleBackButton = () => {
		navigate(-1);
	};
	return (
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
	);
};

export default CourseInfo;

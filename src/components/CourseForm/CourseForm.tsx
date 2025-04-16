import React, { useEffect, useReducer } from 'react';
import styles from './CourseForm.module.css';
import Input from '../Input/Input';
import getCourseDuration from 'src/helpers/getCourseDuration';
import { Button } from '../Button/Button';
import TextArea from './components/TextArea/TextArea';
// import { v4 as uuidv4 } from 'uuid';
import AuthorItem from '../AuthorItem/AuthorItem';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, StoreDispatch } from 'src/store/rootReducer';
import { addAuthorThunk } from 'src/store/authors/thunk';
import { addCourseThunk, editCourseThunk } from 'src/store/courses/thunk';
import { getCourse } from 'src/services';

type Errors = {
	title?: 'empty' | 'lessTwoSymbols';
	description?: 'empty' | 'lessTwoSymbols';
	duration?: 'empty' | 'equalToZero';
	authorName?: 'empty' | 'lessTwoSymbols';
};
type FormStateType = {
	title: string;
	description: string;
	duration: number | null;
	durationInMins: number;
	authorName: string;
	tempAuthorList: { id: string; name: string }[] | [];
	courseAuthors: { id: string; name: string }[] | [];
	errors: Errors;
};

type ActionType =
	| {
			type: 'setErrors';
			payload: Partial<Errors>;
	  }
	| { type: 'removeError'; payload: string }
	| { type: 'setField'; payload: Partial<FormStateType> }
	| { type: 'convertMinsToHours'; payload: number }
	| { type: 'updateTempList'; payload: { id: string; name: string }[] }
	| {
			type: 'addAuthorToCourseList';
			payload: string;
	  }
	| { type: 'removeAuthorFromCourseList'; payload: string }
	| { type: 'removeAuthorFromTempList'; payload: string };

// 	REDUCER!

const reducer = (formState: FormStateType, action: ActionType) => {
	switch (action.type) {
		case 'setErrors':
			return {
				...formState,
				errors: { ...formState.errors, ...action.payload },
			};
		case 'removeError': {
			const newErrors: Errors = Object.fromEntries(
				Object.entries(formState.errors).filter(
					([key]) => key !== action.payload
				)
			);
			return { ...formState, errors: newErrors };
		}

		case 'setField':
			return { ...formState, ...action.payload };
		case 'convertMinsToHours':
			return { ...formState, durationInMins: action.payload };
		case 'updateTempList':
			return {
				...formState,
				tempAuthorList: [...action.payload],
			};
		case 'addAuthorToCourseList':
			//тут в payload будет id автора
			return {
				...formState,
				courseAuthors: [
					...formState.courseAuthors,
					(formState.tempAuthorList as { id: string; name: string }[]).find(
						(authorObject) => authorObject.id === action.payload
					),
				],
			};
		case 'removeAuthorFromCourseList':
			//тут в payload будет id автора
			return {
				...formState,
				courseAuthors: (
					formState.courseAuthors as { id: string; name: string }[]
				).filter((authorObject) => authorObject.id !== action.payload),
			};
		// case 'removeAuthorFromTempList':
		// 	//тут в payload будет id автора
		// 	return {
		// 		...formState,
		// 		tempAuthorList: (
		// 			formState.tempAuthorList as { id: string; name: string }[]
		// 		).filter((authorObject) => authorObject.id !== action.payload),
		// 	};
		default:
			return formState;
	}
};

const CreateCourse = () => {
	const { courseId } = useParams<{ courseId: string }>();
	console.log(courseId);
	// const courses = useSelector((state: RootState) => state.courses);
	const authorsList = useSelector((state: RootState) => state.authors);
	const dispatchRedux = useDispatch<StoreDispatch>();
	let initialState: FormStateType = {
		title: '',
		description: '',
		duration: null,
		durationInMins: 0,
		authorName: '',
		tempAuthorList: [],
		courseAuthors: [],
		errors: {},
	};
	const [formState, dispatch] = useReducer(reducer, initialState);
	const updateInitialState = async (id: string) => {
		const { targetCourse, authors } = await getCourse(id);
		const newInitialState: Partial<FormStateType> = {
			title: targetCourse.title,
			description: targetCourse.description,
			duration: targetCourse.duration,
			durationInMins: targetCourse.duration,
			courseAuthors: [],
			tempAuthorList: authors,
		};
		dispatch({ type: 'setField', payload: newInitialState });
	};
	useEffect(() => {
		if (courseId) {
			updateInitialState(courseId);
		}
	}, [courseId]);

	const validateFormData = (): boolean => {
		const NewErrors: Errors = {};
		if (formState.title === '') NewErrors.title = 'empty';
		if (formState.description === '') NewErrors.description = 'empty';
		if (formState.duration === null) NewErrors.duration = 'empty';
		if (Number(formState.duration) === 0 && formState.duration !== null)
			NewErrors.duration = 'equalToZero';
		if (formState.title.length < 2 && formState.title !== '')
			NewErrors.title = 'lessTwoSymbols';
		if (formState.description.length < 2 && formState.description !== '')
			NewErrors.description = 'lessTwoSymbols';
		dispatch({ type: 'setErrors', payload: NewErrors });
		return Object.keys(NewErrors).length === 0;
	};
	const validateAuthorName = (): boolean => {
		const newErrors: Errors = { ...formState.errors };
		if (formState.authorName === '') {
			newErrors.authorName = 'empty';
		} else if (formState.authorName.length < 2) {
			newErrors.authorName = 'lessTwoSymbols';
		}
		//dispatch тоже асинхронный туи!!!
		dispatch({ type: 'setErrors', payload: newErrors });

		// console.log(formState.errors.authorName);

		return newErrors.authorName === undefined;
	};

	const displayCourseAuthorsList = (
		courseAuthorsList: { id: string; name: string }[] | []
	): string | React.ReactNode => {
		if (courseAuthorsList.length === 0) {
			return 'Author list is empty';
		} else {
			return (
				<ul>
					{courseAuthorsList.map(({ id, name }) => (
						<AuthorItem
							key={id}
							authorName={name}
							buttonContent='remove'
							onClickhandler={(event) => onClickHandler(id, event)}
						/>
					))}
				</ul>
			);
		}
	};

	// Обработчики событий
	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = event.target;
		if (name === 'duration') {
			dispatch({ type: 'convertMinsToHours', payload: Number(value) });
		}
		if (value) {
			dispatch({ type: 'removeError', payload: name as keyof Errors });
		}
		dispatch({ type: 'setField', payload: { [name]: value } });
	};
	//тут мне надо проверить какая именно кнопка нажималосьи дальше действия разные
	const navigate = useNavigate();
	const updateTemplist = async () => {
		await dispatchRedux(addAuthorThunk(formState.authorName)).unwrap();
		dispatch({ type: 'updateTempList', payload: authorsList });
	};
	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const clickedButton = (event.nativeEvent as SubmitEvent)
			.submitter as HTMLButtonElement;
		console.dir(clickedButton);
		if (
			clickedButton.innerText === 'CREATE COURSE' ||
			clickedButton.innerText === 'EDIT COURSE'
		) {
			if (validateFormData()) {
				const newCourse = {
					title: formState.title,
					description: formState.description,
					duration: Number(formState.duration),
					authors:
						formState.courseAuthors.length !== 0
							? (formState.courseAuthors as { id: string; name: string }[]).map(
									(author) => author.id
								)
							: [],
				};
				if (clickedButton.innerText === 'EDIT COURSE') {
					dispatchRedux(editCourseThunk({ ...newCourse, id: courseId }));
				} else {
					dispatchRedux(addCourseThunk(newCourse));
				}

				navigate('/courses');
			}
		}

		if (clickedButton.innerText === 'CREATE AUTHOR') {
			if (validateAuthorName()) {
				updateTemplist();
			}
		}
	};

	const onClickHandler = (
		authorId: string,
		event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>
	) => {
		// лучше мне тут выбрать current target так как иногда target указывает на изображение и проверка имени уже не действует тут
		const clickedButton = event.currentTarget as HTMLButtonElement;
		//мне нужно проверить имя кнопки в зависимости от содержимого контекста (картинки)
		if (clickedButton.name === 'plus-button') {
			dispatch({ type: 'addAuthorToCourseList', payload: authorId });
			// dispatch({ type: 'removeAuthorFromTempList', payload: authorId });
		}
		if (clickedButton.name === 'remove-button') {
			dispatch({ type: 'removeAuthorFromCourseList', payload: authorId });
			// dispatch({ type: 'addAuthorToTempList', payload: authorId });
		}
	};

	return (
		<div className='container'>
			<form className={styles['createCourse-form']} onSubmit={handleSubmit}>
				<h1 className={styles.createCourse__title}>Course edit/create page</h1>
				<div className={styles.createCourse__blank}>
					<h2 className={styles['createCourse__blank-title']}>Main Info</h2>
					<Input
						inputType='text'
						labelId='title'
						labelText='Title'
						elementName='title'
						className={styles['createCourse__blank-inputTitle']}
						placeholderText='Input text'
						onChangeHandler={handleChange}
						errorMessage={formState.errors.title}
						value={formState.title}
					/>

					<TextArea
						elementName='description'
						labelId='courseDescription'
						labelText='Description'
						className={styles['createCourse__blank-desc']}
						placeholderText='Input text'
						onChangeHandler={handleChange}
						errorMessage={formState.errors.description}
						value={formState.description}
					></TextArea>

					<h2>Duration</h2>
					<div className={styles['createCourse__blank-duration-container']}>
						<Input
							inputType='number'
							labelId='duration'
							labelText='Duration'
							onChangeHandler={handleChange}
							elementName='duration'
							errorMessage={formState.errors.duration}
							value={formState.duration?.toString() ?? ''}
						/>
						<span>
							<b>{getCourseDuration(formState.durationInMins)}</b>
						</span>
					</div>
					<div className={styles.authorsSection}>
						<div className={styles['createCourse__blank-authors-container']}>
							<div
								className={styles['createCourse__blank-inputAuthorContainer']}
							>
								<h2>Authors</h2>
								<div className={styles['createCourse__blank-inputAuthor']}>
									<Input
										inputType='text'
										labelId='authorName'
										labelText='Author Name'
										errorMessage={formState.errors.authorName}
										onChangeHandler={handleChange}
										elementName='authorName'
										value={formState.authorName}
									/>
									<Button
										buttonType='submit'
										className={styles.createCourse__buttonCreateAuthor}
									>
										Create author
									</Button>
								</div>
							</div>
							<h3>Authors List</h3>
							<div className={styles['createCourse__blank-allAuthorsNameList']}>
								<ul>
									{(
										formState.tempAuthorList as { id: string; name: string }[]
									).map((author) => {
										return (
											<AuthorItem
												key={author.id}
												authorName={author.name}
												buttonContent='plus'
												onClickhandler={(event) =>
													onClickHandler(author.id, event)
												}
											/>
										);
									})}
								</ul>
							</div>
						</div>
						<div className={styles['createCourse__blank-courseAuthors']}>
							<h2>Course Authors</h2>
							<p className={styles['createCourse__blank-courseAuthorsList']}>
								{displayCourseAuthorsList(formState.courseAuthors)}
							</p>
						</div>
					</div>
				</div>
				<div className={styles['createCourse__buttons']}>
					<Button
						className={styles['createCourse__buttonCancel']}
						onClickhandler={() => navigate('/courses')}
					>
						Cancel
					</Button>
					<Button
						className={styles['createCourse__buttonCreateCourse']}
						buttonType='submit'
					>
						{courseId ? 'Edit course' : 'Create course'}
					</Button>
				</div>
			</form>
		</div>
	);
};

export default CreateCourse;

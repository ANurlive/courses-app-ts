import React, { useReducer } from 'react';
import styles from './CreateCourse.module.css';
import Input from '../Input/Input';
import getCourseDuration from 'src/helpers/getCourseDuration';
import { Button } from '../Button/Button';
import TextArea from './components/TextArea/TextArea';
import { mockedCoursesList, mockedAuthorsList } from 'src/constants';
import { v4 as uuidv4 } from 'uuid';
import AuthorItem from '../AuthorItem/AuthorItem';
import { Header } from '../Header/Header';
import { useNavigate } from 'react-router-dom';

// chatgpt предлагает использовать индексную сигнатуру
type Errors = {
	// [key: string]: 'empty' | 'lessTwoSymbols' | 'equalZero' | undefined;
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
const initialState: FormStateType = {
	title: '',
	description: '',
	duration: null,
	durationInMins: 0,
	authorName: '',
	tempAuthorList: [...mockedAuthorsList],
	courseAuthors: [],
	errors: {},
};
type ActionType =
	| {
			type: 'setErrors';
			payload: Partial<Errors>;
	  }
	| { type: 'removeError'; payload: string }
	| { type: 'setField'; payload: Partial<FormStateType> }
	| { type: 'convertMinsToHours'; payload: number }
	| { type: 'addAuthorToTempList'; payload: string }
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

			// const { [action.payload], ...restErrors } = formState.errors;
			// return { ...formState, errors: restErrors as Errors };
		}

		case 'setField':
			return { ...formState, ...action.payload };
		case 'convertMinsToHours':
			return { ...formState, durationInMins: action.payload };
		case 'addAuthorToTempList':
			return {
				...formState,
				tempAuthorList: [
					...formState.tempAuthorList,
					mockedAuthorsList.find(
						(authorObject) => authorObject.id === action.payload
					),
				],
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
		case 'removeAuthorFromTempList':
			//тут в payload будет id автора
			return {
				...formState,
				tempAuthorList: (
					formState.tempAuthorList as { id: string; name: string }[]
				).filter((authorObject) => authorObject.id !== action.payload),
			};
		default:
			return formState;
	}
};

const CreateCourse = () => {
	const [formState, dispatch] = useReducer(reducer, initialState);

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
		console.log(`${name} is changing to ${value}`);
		if (name === 'duration') {
			dispatch({ type: 'convertMinsToHours', payload: Number(value) });
		}
		if (value) {
			// const { [name]: _, ...restErrors } = formState.errors;
			dispatch({ type: 'removeError', payload: name as keyof Errors });
		}
		dispatch({ type: 'setField', payload: { [name]: value } });
	};
	//тут мне надо проверить какая именно кнопка нажималосьи дальше действия разные
	const navigate = useNavigate();

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const clickedButton = (event.nativeEvent as SubmitEvent)
			.submitter as HTMLButtonElement;
		console.dir(clickedButton);
		if (clickedButton.innerText === 'CREATE COURSE') {
			if (validateFormData()) {
				mockedCoursesList.push({
					id: uuidv4(),
					title: formState.title,
					description: formState.description,
					creationDate: new Date().toLocaleDateString().split('.').join('/'),
					duration: Number(formState.duration),
					authors:
						formState.courseAuthors.length !== 0
							? (formState.courseAuthors as { id: string; name: string }[]).map(
									(author) => author.id
								)
							: [],
				});
				// для проверки добавился ли в список
				console.log(mockedCoursesList);
				navigate('/courses');
			}
		}
		if (clickedButton.innerText === 'CREATE AUTHOR') {
			if (validateAuthorName()) {
				const authorId: string = uuidv4();
				mockedAuthorsList.push({
					id: authorId,
					name: formState.authorName,
				});
				//для проверки добавился ли в список
				console.log(mockedAuthorsList);
				dispatch({ type: 'addAuthorToTempList', payload: authorId });
			}
		}
	};

	const onClickHandler = (
		authorId: string,
		event:
			| React.MouseEvent<HTMLButtonElement>
			| React.TouchEvent<HTMLButtonElement>
	) => {
		//как тут быть? мне тут сразу учесть и для планшета и смартфона и не только событие клик брать??
		// console.dir(event.target);
		// console.dir(event.currentTarget);
		// лучше мне тут выбрать current target так как иногда target указывает на изображение и проверка имени уже не действует тут
		const clickedButton = event.currentTarget as HTMLButtonElement;
		//мне нужно проверить имя кнопки в зависимости от содержимого контекста (картинки)
		if (clickedButton.name === 'plus-button') {
			dispatch({ type: 'addAuthorToCourseList', payload: authorId });
			dispatch({ type: 'removeAuthorFromTempList', payload: authorId });
		}
		if (clickedButton.name === 'remove-button') {
			dispatch({ type: 'removeAuthorFromCourseList', payload: authorId });
			dispatch({ type: 'addAuthorToTempList', payload: authorId });
		}
	};
	return (
		<div className='container-wide'>
			<Header className={styles.header} />
			<div className='container'>
				<form className={styles['createCourse-form']} onSubmit={handleSubmit}>
					<h1 className={styles.createCourse__title}>
						Course edit/create page
					</h1>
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
						/>

						<TextArea
							elementName='description'
							labelId='courseDescription'
							labelText='Description'
							className={styles['createCourse__blank-desc']}
							placeholderText='Input text'
							onChangeHandler={handleChange}
							errorMessage={formState.errors.description}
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
								<div
									className={styles['createCourse__blank-allAuthorsNameList']}
								>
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
						<Button className={styles['createCourse__buttonCancel']}>
							Cancel
						</Button>
						<Button
							className={styles['createCourse__buttonCreateCourse']}
							buttonType='submit'
						>
							Create course
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateCourse;

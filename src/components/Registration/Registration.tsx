import React, { useState } from 'react';
import styles from './Registration.module.css';
import { Button } from '../Button/Button';
import Input from '../Input/Input';
import { FormDataType } from 'src/types/FormData';

const Registration = () => {
	const [formData, setFormData] = useState<FormDataType>({
		name: '',
		email: '',
		password: '',
	});
	const [errors, setErrors] = useState<Partial<FormDataType>>({});

	const validateFormData = (): boolean => {
		let newErrors: Partial<FormDataType> = {};
		if (formData.name.trim() === '') newErrors.name = 'empty';
		if (formData.email.trim() === '') newErrors.email = 'empty';
		if (formData.password.trim() === '') newErrors.password = 'empty';
		setErrors(newErrors);

		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		// console.dir(event.target);
		const { name, value } = event.target;
		value ? setErrors((prevErrors) => ({ ...prevErrors, [name]: '' })) : null;
		setFormData((prevData) => ({ ...prevData, [name]: value }));
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (validateFormData()) {
			console.log('form submitted', formData);
			setErrors({});
		}
	};
	return (
		<div className={styles.registration}>
			<h1 className={styles.registration__title}>Registration</h1>
			<form className={styles.registration__form} onSubmit={handleSubmit}>
				<Input
					elementName='name'
					inputType='text'
					labelId='name'
					labelText='Name'
					placeholderText='Input text'
					className={styles.registration__input}
					onChangeHandler={handleChange}
					errorMessage={errors.name}
				/>
				<Input
					elementName='email'
					inputType='email'
					labelId='email'
					labelText='Email'
					placeholderText='Input email'
					className={styles.registration__input}
					onChangeHandler={handleChange}
					errorMessage={errors.email}
				/>
				<Input
					elementName='password'
					inputType='password'
					labelId='password'
					labelText='Password'
					placeholderText='Input password'
					className={styles.registration__input}
					onChangeHandler={handleChange}
					errorMessage={errors.password}
				/>
				<Button buttonType='submit' className={styles.registration__button}>
					Login
				</Button>
				<p>
					If you have an account you may{' '}
					<a href='#'>
						<b>Login</b>
					</a>
				</p>
			</form>
		</div>
	);
};

export default Registration;

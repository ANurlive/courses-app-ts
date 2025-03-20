import React, { useState } from 'react';
import styles from './Login.module.css';
import Input from '../Input/Input';
import { Button } from '../Button/Button';
import { FormDataType } from 'src/types/FormData';
import { Link } from 'react-router-dom';

const Login = () => {
	const [formData, setFormData] = useState<FormDataType>({
		email: '',
		password: '',
	});
	const [errors, setErrors] = useState<FormDataType>({});

	const validateFormData = (): boolean => {
		const newErrors: FormDataType = {};
		if (formData.email === '') newErrors.email = 'empty';
		if (formData.password === '') newErrors.password = 'empty';
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
		<div className={styles.login}>
			<h1 className={styles.login__title}>Login</h1>
			<form className={styles.login__form} onSubmit={handleSubmit}>
				<Input
					inputType='email'
					elementName='email'
					labelId='email'
					labelText='Email'
					placeholderText='Input email'
					onChangeHandler={handleChange}
					errorMessage={errors.email}
				/>
				<Input
					inputType='password'
					elementName='password'
					labelId='password'
					labelText='Password'
					placeholderText='Enter password'
					onChangeHandler={handleChange}
					errorMessage={errors.password}
				/>
				<Button className={styles.login__button} buttonType='submit'>
					Login
				</Button>
				<p className={styles.login__note}>
					If you do not have an account you may
					<a href='#'>
						{/* <b> Registration</b> */}
						<Link to='./Registration'>Registration</Link>
					</a>
				</p>
			</form>
		</div>
	);
};

export default Login;

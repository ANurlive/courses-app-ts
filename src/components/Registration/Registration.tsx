import React, { useState } from 'react';
import styles from './Registration.module.css';
import { Button } from '../Button/Button';
import Input from '../Input/Input';
import { RegisterFormData } from 'src/types/FormData';
import { Link, useNavigate } from 'react-router-dom';
import { register } from 'src/services';

const Registration = () => {
	const [formData, setFormData] = useState<RegisterFormData>({
		name: '',
		email: '',
		password: '',
	} as RegisterFormData);
	const [errors, setErrors] = useState<Partial<RegisterFormData>>({});
	const navigate = useNavigate();
	const validateFormData = (): boolean => {
		let newErrors: Partial<RegisterFormData> = {};
		if (formData.name.trim() === '') newErrors.name = 'empty';
		if (formData.email.trim() === '') newErrors.email = 'empty';
		if (formData.password.trim() === '') newErrors.password = 'empty';
		setErrors(newErrors);

		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;
		if (value) setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
		setFormData((prevData) => ({ ...prevData, [name]: value }));
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (validateFormData()) {
			const data = {
				name: formData.name,
				email: formData.email,
				password: formData.password,
			};
			try {
				register(data);
				navigate('/login');
				setFormData({
					name: '',
					email: '',
					password: '',
				});
				setErrors({});
			} catch (error) {
				console.log(error);
			}
		}
	};
	return (
		<div className={`${styles.registration} container`}>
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
					Registration
				</Button>
				<p>
					If you have an account you may <Link to='/login'> Login</Link>
				</p>
			</form>
		</div>
	);
};

export default Registration;

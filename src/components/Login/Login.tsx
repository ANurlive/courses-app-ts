import React, { useState } from 'react';
import styles from './Login.module.css';
import Input from '../Input/Input';
import { Button } from '../Button/Button';
import { FormDataType } from 'src/types/FormData';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from 'src/AuthContext';
import { Header } from '../Header/Header';

const Login = () => {
	const [formData, setFormData] = useState<FormDataType>({
		email: '',
		password: '',
	});
	const [errors, setErrors] = useState<FormDataType>({});
	const { login, isAuthenticated } = useAuth();
	const navigate = useNavigate();

	const validateFormData = (): boolean => {
		const newErrors: FormDataType = {};
		if (formData.email === '') newErrors.email = 'empty';
		if (formData.password === '') newErrors.password = 'empty';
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
				name: null,
				email: formData.email,
				password: formData.password,
			};
			try {
				const response = await fetch('http://localhost:4000/login', {
					method: 'POST',
					headers: {
						'Content-type': 'application/json',
					},
					body: JSON.stringify(data),
				});
				if (!response.ok) {
					throw new Error(`${response.status}`);
				}
				const result = await response.json();
				login(result.user.name);
				localStorage.setItem('userToken', result.result);
				console.log('form submitted', result);
				setErrors({});
				navigate('/courses');
			} catch (error) {
				console.log(error);
			}
		}
	};
	if (isAuthenticated) {
		return <Navigate to='/courses' />;
	}
	return (
		<div className='container-wide'>
			<Header hideNameAndButton={true} />
			<div className='container'>
				<div className={`${styles.login} container`}>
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
							<Link to='/registration'> Registration</Link>
						</p>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Login;

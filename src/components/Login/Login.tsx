import React, { useState } from 'react';
import styles from './Login.module.css';
import Input from '../Input/Input';
import { Button } from '../Button/Button';
import { LoginFormData } from 'src/types/FormData';
import { Link, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from 'src/store/user/thunk';
import { RootState, StoreDispatch } from 'src/store/rootReducer';

const Login = () => {
	const user = useSelector((state: RootState) => state.user);
	const [formData, setFormData] = useState<LoginFormData>({
		email: '',
		password: '',
	} as LoginFormData);
	const [errors, setErrors] = useState<LoginFormData>({} as LoginFormData);
	// const { login, isAuthenticated } = useAuth();
	const dispatch = useDispatch<StoreDispatch>();
	// const navigate = useNavigate();

	const validateFormData = (): boolean => {
		const newErrors = {} as LoginFormData;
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
				email: formData.email,
				password: formData.password,
			};

			dispatch(loginThunk(data));
		}
	};

	if (user.isAuth) {
		return <Navigate to='/courses' />;
	}

	return (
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
	);
};

export default Login;

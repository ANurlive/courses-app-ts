import styles from './Header.module.css';
import React, { useEffect, useState } from 'react';
import { Logo } from './components/Logo/Logo';
import { Button } from '../Button/Button';
import { useLocation, useNavigate } from 'react-router-dom';
import ModalWindow from '../ModalWindow/ModalWindow';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, StoreDispatch } from 'src/store/rootReducer';
import { logoutThunk } from 'src/store/user/thunk';

export const Header: React.FC = () => {
	const [hidingNameAndButton, setHiding] = useState(false);
	const location = useLocation();

	useEffect(() => {
		if (location.pathname === '/login' || location.pathname === '/logout') {
			setHiding(true);
		} else {
			setHiding(false);
		}
	}, [location.pathname]);

	const { isAuth, name } = useSelector((state: RootState) => state.user);
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();
	const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

	//закрытие модального окна только после успешной обработки запроса
	const closeModal = () => {
		setIsModalOpen(false);
		navigate('/login');
	};
	const yesButtonHandler = async () => {
		await dispatch(logoutThunk(closeModal));
	};

	const handleButtonClick = (
		event:
			| React.MouseEvent<HTMLButtonElement>
			| React.TouchEvent<HTMLButtonElement>
	) => {
		// console.dir(event.currentTarget.innerText);
		if (event.currentTarget.textContent?.toLowerCase() === 'logout') {
			setIsModalOpen(true);
		} else if (event.currentTarget.textContent?.toLowerCase() === 'login') {
			navigate('/login');
		}
	};
	return (
		<header className={styles.header}>
			<Logo className={styles.header__logo}></Logo>
			<div className={styles['header-name-button']}>
				{!hidingNameAndButton && (
					<>
						{isAuth && <span className={styles.userName}>{name}</span>}
						<Button
							onClickhandler={handleButtonClick}
							className={styles.header__button}
						>
							{isAuth ? 'Logout' : 'Login'}
						</Button>
					</>
				)}
			</div>

			<ModalWindow
				isOpen={isModalOpen}
				quitHandler={() => setIsModalOpen(false)}
				yesButtonHandler={yesButtonHandler}
			>
				<span>Are you sure to logout?</span>
			</ModalWindow>
		</header>
	);
};

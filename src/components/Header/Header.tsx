import styles from './Header.module.css';
import React, { useState } from 'react';
import { Logo } from './components/Logo/Logo';
import { Button } from '../Button/Button';
import { useAuth } from 'src/AuthContext';
import { useNavigate } from 'react-router-dom';
import ModalWindow from '../ModalWindow/ModalWindow';

type HeaderPropsType = {
	className?: string;
	hideNameAndButton?: boolean;
};

export const Header: React.FC<HeaderPropsType> = ({
	className,
	hideNameAndButton = false,
}) => {
	const { isAuthenticated, logout } = useAuth();
	const navigate = useNavigate();
	const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
	const yesButtonHandler = () => {
		logout();
		navigate('/login');
		localStorage.removeItem('userToken');
	};
	const handleButtonClick = (
		event:
			| React.MouseEvent<HTMLButtonElement>
			| React.TouchEvent<HTMLButtonElement>
	) => {
		console.dir(event.currentTarget.innerText);
		if (event.currentTarget.textContent?.toLowerCase() === 'logout') {
			setIsModalOpen(true);
		} else if (event.currentTarget.textContent?.toLowerCase() === 'login') {
			navigate('/login');
		}
	};
	return (
		<header className={`${styles.header} ${className || ''}`}>
			<Logo className={styles.header__logo}></Logo>
			<div className={styles['header-name-button']}>
				{!hideNameAndButton && (
					<>
						{isAuthenticated && (
							<span className={styles.userName}>
								{localStorage.getItem('userName')}
							</span>
						)}
						<Button
							onClickhandler={handleButtonClick}
							className={styles.header__button}
						>
							{isAuthenticated ? 'Logout' : 'Login'}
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

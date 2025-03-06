import styles from './Header.module.css';
import React from 'react';
import { Logo } from './components/Logo/Logo';
import { Button } from '../Button/Button';

export const Header: React.FC = () => {
	return (
		<header className={styles.header}>
			<Logo></Logo>
			<Button>Login</Button>
		</header>
	);
};

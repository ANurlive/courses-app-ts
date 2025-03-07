import styles from './Header.module.css';
import React from 'react';
import { Logo } from './components/Logo/Logo';
import { Button } from '../Button/Button';

export const Header: React.FC<{ className?: string }> = ({ className }) => {
	return (
		<header className={`${styles.header} ${className || ''}`}>
			<Logo className={styles.header__logo}></Logo>
			<Button className={styles.header__button}>Login</Button>
		</header>
	); //стоит ли для манипуляции положением кнопки поместить его в контейнер отдельный
	// с классом и дальше работаю с этим классом. Или как то предусмотреть передачу дополнительного стиля в компонент
};

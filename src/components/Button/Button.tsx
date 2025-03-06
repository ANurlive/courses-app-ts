import React from 'react';
import styles from './Button.module.css';

export const Button: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	//тут ReactNode это универсальный тип данных, который описывает всё
	// что может быть вложено внутри реакт компонента

	return <button className={styles.button}>{children}</button>;
};

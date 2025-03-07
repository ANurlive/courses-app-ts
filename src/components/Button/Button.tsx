import React from 'react';
import styles from './Button.module.css';
import iconEdit from '../../assets/icons/Icon-Edit.svg';
import iconTrash from '../../assets/icons/Icon-Trash.svg';

type ButtonPropsType = {
	className?: string;
	children?: React.ReactNode;
	content?: string;
};

export const Button: React.FC<ButtonPropsType> = ({
	children,
	className,
	content,
}) => {
	//тут ReactNode это универсальный тип данных, который описывает всё
	// что может быть вложено внутри реакт компонента
	console.log(className);
	switch (content) {
		case 'edit':
			children = <img src={iconEdit} />;
			break;
		case 'trash':
			children = <img src={iconTrash} />;
			break;
	}
	return (
		<button className={`${styles.button} ${className || ''} `}>
			{children}
		</button>
	);
};

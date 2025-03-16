import React from 'react';
import styles from './Button.module.css';
import iconEdit from '../../assets/icons/Icon-Edit.svg';
import iconTrash from '../../assets/icons/Icon-Trash.svg';
import iconPlus from '../../assets/icons/plus.svg';
import iconRemove from '../../assets/icons/remove.svg';

type ButtonPropsType = {
	className?: string;
	children?: React.ReactNode;
	content?: string;
	buttonType?: 'button' | 'submit' | 'reset';
	onClickhandler?: (
		// eslint-disable-next-line no-unused-vars
		event:
			| React.MouseEvent<HTMLButtonElement>
			| React.TouchEvent<HTMLButtonElement>
	) => void;
};

export const Button: React.FC<ButtonPropsType> = ({
	children,
	className,
	content,
	buttonType = 'button',
	onClickhandler,
}) => {
	//тут ReactNode это универсальный тип данных, который описывает всё
	// что может быть вложено внутри реакт компонента
	// console.log(className);
	switch (content) {
		case 'edit':
			children = <img src={iconEdit} />;
			break;
		case 'trash':
			children = <img src={iconTrash} />;
			break;
		case 'plus':
			children = <img src={iconPlus} />;
			break;
		case 'remove':
			children = <img src={iconRemove} />;
			break;
	}
	return (
		<button
			className={`${styles.button} ${className || ''} `}
			type={buttonType}
			onClick={onClickhandler}
			name={content ? `${content}-button` : 'text-button'}
		>
			{children}
		</button>
	);
};

import React from 'react';
import styles from './AuthorItem.module.css';
import { Button } from '../Button/Button';
const nameee = 2;
type AuthorItemPropsType = {
	authorName: string;
	buttonContent: 'plus' | 'remove';
	onClickhandler?: (
		// eslint-disable-next-line no-unused-vars
		event:
			| React.MouseEvent<HTMLButtonElement>
			| React.TouchEvent<HTMLButtonElement>
	) => void;
};
const AuthorItem: React.FC<AuthorItemPropsType> = ({
	authorName,
	buttonContent,
	onClickhandler,
}) => {
	return (
		<div className={styles.authorItem__container}>
			<span className={styles.authorItem__name}>{authorName}</span>
			<Button
				className={styles.buttonForAuthorItem}
				buttonType='button'
				content={buttonContent}
				// тут у меня вставляется обработчик ()=> onClickHandler(id, event)
				onClickhandler={onClickhandler}
			/>
		</div>
	);
};

export default AuthorItem;

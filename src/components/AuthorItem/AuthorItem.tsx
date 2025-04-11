import React, { SyntheticEvent } from 'react';
import styles from './AuthorItem.module.css';
import { Button } from '../Button/Button';

type AuthorItemPropsType = {
	authorName: string;
	buttonContent: 'plus' | 'remove';
	onClickhandler?: (
		event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>
	) => void;
};
const AuthorItem = ({
	authorName,
	buttonContent,
	onClickhandler,
}: AuthorItemPropsType) => {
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

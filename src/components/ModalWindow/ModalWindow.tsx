import React from 'react';
import styles from './ModalWindow.module.css';
import { Button } from '../Button/Button';

type ModalWindowPropsType = {
	isOpen: boolean;
	yesButtonHandler: () => void;
	quitHandler: () => void;
	children: React.ReactNode;
};

const ModalWindow: React.FC<ModalWindowPropsType> = ({
	isOpen = false,
	yesButtonHandler,
	children,
	quitHandler,
}) => {
	if (!isOpen) return null;

	return (
		<div className={styles.darkBackground} onClick={quitHandler}>
			<div
				className={styles.modalWindow}
				onClick={(event) => event.stopPropagation()}
			>
				<div className={styles.questionContainer}>{children}</div>
				<div className={styles.buttonsContainer}>
					<Button onClickhandler={yesButtonHandler}>Yes</Button>
					<Button onClickhandler={quitHandler}>Cancel</Button>
				</div>
			</div>
		</div>
	);
};

export default ModalWindow;

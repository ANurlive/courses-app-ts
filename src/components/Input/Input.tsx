import React from 'react';
import styles from './Input.module.css';

type InputPropsType = {
	inputType: string;
	labelId?: string;
	labelText?: string;
	placeholderText?: string;
	onChangeHandler?: (
		// eslint-disable-next-line no-unused-vars
		event: React.ChangeEvent<HTMLInputElement>
	) => void;
	className?: string;
	elementName?: string;
	errorMessage?: string;
	value?: string;
	defaultValue?: string;
};

const Input: React.FC<InputPropsType> = ({
	inputType,
	labelId,
	labelText,
	placeholderText,
	onChangeHandler,
	className,
	elementName,
	errorMessage,
	value,
	defaultValue,
}) => {
	const displayErrorText = (errorMessage: string) => {
		switch (errorMessage) {
			case 'empty':
				return `${labelText} is required`;
			case 'lessTwoSymbols':
				return 'Please enter at least 2 characters';
			case 'equalToZero':
				return `${labelText} should be more than 0 minutes`;
		}
	};
	return (
		<div className={`${styles.inputContainer} ${className || ''}`}>
			{labelText && (
				<label className={styles.label} htmlFor={labelId}>
					{labelText}
				</label>
			)}
			<input
				className={`${styles.input} ${errorMessage ? styles['input--error'] : ''}`}
				type={inputType}
				id={labelId}
				placeholder={placeholderText}
				onChange={onChangeHandler}
				name={elementName}
				// если value передаётся — инпут контролируемый
				{...(value !== undefined ? { value } : {})}
				// если value не передаётся — можно указать defaultValue
				{...(value === undefined && defaultValue ? { defaultValue } : {})}
			/>
			<span
				className={`${styles['errorMessage-off']} ${errorMessage ? styles['errorMessage-on'] : ''}`}
			>
				{displayErrorText(errorMessage)}
			</span>
		</div>
	);
};

export default Input;

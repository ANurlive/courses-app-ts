import React from 'react';
import styles from './TextArea.module.css';

type TextAreaPropsType = {
	labelId?: string;
	labelText?: string;
	elementName?: string;
	className?: string;
	placeholderText?: string;
	onChangeHandler?: (
		// eslint-disable-next-line no-unused-vars
		event: React.ChangeEvent<HTMLTextAreaElement>
	) => void;
	errorMessage?: string;
	value?: string;
	defaultValue?: string;
};

const TextArea: React.FC<TextAreaPropsType> = ({
	labelId,
	labelText,
	elementName,
	className,
	placeholderText,
	onChangeHandler,
	errorMessage,
	value,
	defaultValue,
}) => {
	return (
		<div className={`${styles.textAreaContainer} ${className || ''}`}>
			<label htmlFor={labelId} className={styles.textArea__label}>
				{labelText}
			</label>
			<textarea
				name={elementName}
				id={labelId}
				onChange={onChangeHandler}
				className={`${styles['textArea__input']} ${errorMessage ? styles['textArea--error'] : ''}`}
				placeholder={placeholderText}
				// если value передаётся — инпут контролируемый
				{...(value !== undefined ? { value } : {})}
				// если value не передаётся — можно указать defaultValue
				{...(value === undefined && defaultValue ? { defaultValue } : {})}
			></textarea>
			{errorMessage && (
				<span className={styles.errorMessage}>{labelText} is required</span>
			)}
		</div>
	);
};

export default TextArea;

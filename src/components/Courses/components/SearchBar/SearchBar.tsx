import React from 'react';
import styles from './SearchBar.module.css';
import { Button } from 'src/components/Button/Button';
import Input from 'src/components/Input/Input';

type SearchBarPropsType = {
	className?: string;
	changeHandler?: //eslint-disable-next-line no-unused-vars
	(event: React.ChangeEvent<HTMLInputElement>) => void;
};
const SearchBar: React.FC<SearchBarPropsType> = ({
	className,
	changeHandler,
}) => {
	return (
		<div className={`${styles.searchBar} ${className || ''}`}>
			<Input
				inputType='text'
				className={styles.searchBar__input}
				placeholderText='Input text'
				elementName='searchInput'
				onChangeHandler={changeHandler}
			/>
			<Button buttonType='button' className={styles.searchBar__button}>
				Search
			</Button>
		</div>
	);
};

export default SearchBar;

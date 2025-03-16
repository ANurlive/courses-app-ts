import React from 'react';
import styles from './SearchBar.module.css';
import { Button } from 'src/components/Button/Button';

const SearchBar = () => {
	return (
		<form action='' className={styles.searchBar}>
			<input
				type='text'
				className={styles.searchBar__input}
				placeholder='Input text'
				id='searchInput'
			/>
			{/* <label htmlFor=''></label> */}
			<Button buttonType='button' className={styles.searchBar__button}>
				Search
			</Button>
		</form>
	);
};

export default SearchBar;

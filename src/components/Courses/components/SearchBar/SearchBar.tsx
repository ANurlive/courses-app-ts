import React from 'react';
import styles from './SearchBar.module.css';
import { Button } from 'src/components/Button/Button';

const SearchBar = () => {
	return (
		<div className={styles.searchBar}>
			<form action=''>
				<input type='text' />
				<label htmlFor=''></label>
				<Button>Search</Button>
			</form>
		</div>
	);
};

export default SearchBar;

import React from 'react';
import styles from './Layout.module.css';
import { Header } from '../Header/Header';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	return (
		<div className={styles.appLayout}>
			<Header />
			{children}
		</div>
	);
};

export default Layout;

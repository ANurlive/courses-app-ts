import React, { createContext, useContext, useState } from 'react';

type AuthContextType = {
	isAuthenticated: boolean;
	//eslint-disable-next-line no-unused-vars
	login: (name: string) => void;
	logout: () => void;
};
const AuthContext = createContext<AuthContextType | null>(null);

//провадер контекста

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
		return localStorage.getItem('isAuthenticated') === 'true';
	});
	const login = (name: string) => {
		setIsAuthenticated(true);
		localStorage.setItem('isAuthenticated', 'true');
		localStorage.setItem('userName', name);
	};
	const logout = () => {
		setIsAuthenticated(false);
		localStorage.removeItem('isAuthenticated');
		localStorage.removeItem('userName');
	};

	return (
		<AuthContext.Provider value={{ isAuthenticated, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = (): AuthContextType => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be within the AuthProvider');
	}
	return context;
};

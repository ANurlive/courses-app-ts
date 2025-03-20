import React, { createContext, useContext, useState } from 'react';

type AuthContextType = {
	isAuthenticated: boolean;
	login: () => void;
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
	const login = () => {
		setIsAuthenticated(true);
		localStorage.setItem('isAuthenticated', 'true');
	};
	const logout = () => {
		setIsAuthenticated(false);
		localStorage.removeItem('isAuthenticated');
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

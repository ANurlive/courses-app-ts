import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from 'src/store/rootReducer';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const { role } = useSelector((state: RootState) => state.user);
	if (role === 'admin') {
		return <>{children}</>;
	}
	if (role === 'user') {
		return <Navigate to='/courses' />;
	}
};

export default PrivateRoute;

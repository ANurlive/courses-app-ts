import { useNavigate } from 'react-router-dom';
import logo from '../../../../assets/logo/logo.svg';
import React from 'react';

type LogoPropsType = {
	className?: string;
};
export const Logo: React.FC<LogoPropsType> = ({ className }) => {
	const navigate = useNavigate();
	return (
		<div className={className} onClick={() => navigate('/courses')}>
			<img src={logo} alt='logo' />
		</div>
	);
};

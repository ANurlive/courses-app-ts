import logo from '../../../../assets/logo/logo.svg';
import React from 'react';

type LogoPropsType = {
	className?: string;
};
export const Logo: React.FC<LogoPropsType> = ({ className }) => {
	return (
		<div className={className}>
			<img src={logo} alt='logo' />
		</div>
	);
};

const formatCreationDate = (date: string) => {
	return date.split('/').join('.');
};

export default formatCreationDate;

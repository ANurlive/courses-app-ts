const getCourseDuration = (minutes: number) => {
	let hh = Math.floor(minutes / 60);
	let hours = hh >= 10 ? `${hh}` : `0${hh}`;
	let mm = minutes % 60;
	let mins = mm >= 10 ? `${mm}` : `0${mm}`;
	return hh === 1 ? `${hours}:${mins} hour` : `${hours}:${mins} hours`;
};

export default getCourseDuration;

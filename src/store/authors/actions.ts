import { AuthorType } from 'src/types/CourseData';
import { AuthorsActionType } from './types';

export const saveAuthors = (authors: AuthorType[]) => ({
	type: AuthorsActionType.SAVE_AUTHORS,
	payload: authors,
});

export const addAuthor = (author: AuthorType) => ({
	type: AuthorsActionType.ADD_AUTHOR,
	payload: author,
});

export const deleteAuthor = (id: string) => ({
	type: AuthorsActionType.SAVE_AUTHORS,
	payload: id,
});

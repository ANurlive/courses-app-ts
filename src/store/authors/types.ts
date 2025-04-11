import { AuthorType } from 'src/types/CourseData';

export const enum AuthorsActionType {
	SAVE_AUTHORS = 'SAVE_AUTHORS',
	ADD_AUTHOR = 'ADD_AUTHOR',
	DELETE_AUTHOR = 'DELETE_AUTHOR',
}

interface SaveAuthors {
	type: AuthorsActionType.SAVE_AUTHORS;
	payload: AuthorType[];
}
interface AddAuthor {
	type: AuthorsActionType.ADD_AUTHOR;
	payload: AuthorType;
}
// тут будет передаваться id удаляемого автора
interface DeleteAuthor {
	type: AuthorsActionType.DELETE_AUTHOR;
	payload: string;
}

export type AuthorsAction = SaveAuthors | AddAuthor | DeleteAuthor;

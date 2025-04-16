import { createAsyncThunk } from '@reduxjs/toolkit';
import { addAuthor, fetchAuthors } from 'src/services';

export const fetchAuthorsThunk = createAsyncThunk('authors/fetch', async () => {
	return fetchAuthors();
});
export const addAuthorThunk = createAsyncThunk(
	'authors/add',
	async (name: string) => {
		return addAuthor(name);
	}
);

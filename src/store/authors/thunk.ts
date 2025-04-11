import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAuthors } from 'src/services';

export const fetchAuthorsThunk = createAsyncThunk('authors/fetch', async () => {
	return fetchAuthors();
});

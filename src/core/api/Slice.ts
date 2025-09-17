import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


interface DataItem {
    userId: number;
    id: number;
    title: string;
    body: string;
}


interface DataState {
    items: DataItem[];
    loading: boolean;
    error: string | null;
}


const initialState: DataState = {
    items: [],
    loading: false,
    error: null,
};


export const fetchData = createAsyncThunk(
    'data/fetchData',
    async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await response.json();
            return data;
        } catch (error) {
            return(error as Error);
        }
    }
);


const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchData.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchData.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});


export default dataSlice.reducer;

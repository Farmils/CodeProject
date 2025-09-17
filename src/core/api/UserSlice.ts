import {createAsyncThunk, createSlice, type PayloadAction} from '@reduxjs/toolkit';


interface UserState {
    username: string | null;
}


const initialState: UserState = {
    username: null,
};
export const fetchUser = createAsyncThunk(
    'user/fetchUser',
    async (username: string, { rejectWithValue }) => {
        try {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/users?username=${username}`
            );
            const users = await response.json();
            console.log(users)
            return users;
        } catch (error) {
            return rejectWithValue((error as Error).message);
        }
    }
);


const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {

        setUsername: (state, action: PayloadAction<string>) => {
            state.username = action.payload;
        },

        logout: (state) => {
            state.username = null;
        },
    },
});


export const { setUsername, logout } = userSlice.actions;
export default userSlice.reducer;

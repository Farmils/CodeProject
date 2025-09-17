import {configureStore} from "@reduxjs/toolkit";
import dataReducer from "./Slice.ts";
import userReducer from "./UserSlice.ts"

export const store = configureStore({
    reducer: {
        data: dataReducer,
        user: userReducer
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { configureStore, createSlice } from "@reduxjs/toolkit";
const initialState = {
    id: 1,
    userName: "Nguyễn Văn Nam",
    gender: "Nam",
    dateBirth: "20/03/2023",
    address: "Thanh Xuân, Hà Nội",
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
});
export const store = configureStore({
    reducer: {
        user: userSlice.reducer,
    },
});
export type RootState = ReturnType<typeof store.getState>;

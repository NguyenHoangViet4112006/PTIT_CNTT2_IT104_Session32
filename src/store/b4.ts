import { configureStore, createSlice } from "@reduxjs/toolkit";
const randomSlice = createSlice({
    name: "randomNumbers",
    initialState: [] as number[],
    reducers: {
        addRandomNumber: (state, action) => {
        state.push(action.payload);
        },
    },
    });
    export const { addRandomNumber } = randomSlice.actions;

    export const store = configureStore({
    reducer: {
        randomNumbers: randomSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
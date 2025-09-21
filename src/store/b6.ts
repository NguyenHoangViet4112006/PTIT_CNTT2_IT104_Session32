import { configureStore, createSlice } from "@reduxjs/toolkit";
const themeSlice = createSlice({
    name: "theme",
    initialState: localStorage.getItem("theme") || "light",
    reducers: {
        toggleTheme: (state) => {
        const newTheme = state === "light" ? "dark" : "light";
        localStorage.setItem("theme", newTheme);
        return newTheme;
        },
        setTheme: (_, action) => {
        localStorage.setItem("theme", action.payload);
        return action.payload;
        },
    },
});

export const { toggleTheme, setTheme } = themeSlice.actions;

export const store = configureStore({
    reducer: {
        theme: themeSlice.reducer,
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
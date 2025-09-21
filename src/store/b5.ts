import { configureStore, createSlice } from "@reduxjs/toolkit";
const companySlice = createSlice({
    name: "company",
    initialState: "Rikkei Academy",
    reducers: {
        changeCompany: () => {
        return "RikkeiSoft";
        },
    },
});

export const { changeCompany } = companySlice.actions;

export const store = configureStore({
    reducer: {
        company: companySlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
import { configureStore, createSlice } from "@reduxjs/toolkit";

// Dữ liệu ban đầu
const initialUsers = [
  { id: 1, name: "Nguyễn Văn A", gender: "Nam", dob: "2000-01-01", address: "Hà Nội" },
  { id: 2, name: "Trần Thị B", gender: "Nữ", dob: "1999-05-12", address: "Hồ Chí Minh" },
  { id: 3, name: "Lê Văn C", gender: "Nam", dob: "2001-09-20", address: "Đà Nẵng" },
];

// Slice quản lý user
const userSlice = createSlice({
  name: "users",
  initialState: initialUsers,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    },
    removeUser: (state, action) => {
      return state.filter((user) => user.id !== action.payload);
    },
  },
});

export const { addUser, removeUser } = userSlice.actions;

export const store = configureStore({
  reducer: {
    users: userSlice.reducer,
  },
});

// Kiểu dữ liệu RootState và AppDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

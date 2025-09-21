import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/";
/*
import Profile from "./components/Profile";
import ListUser from "./components/ListUsers";
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import ChangeState from "./components/ChangeState";
import ThemeToggle from "./components/ThemeToggle";
*/
import Register from "./components/Register";
import Login from "./components/Login";
export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
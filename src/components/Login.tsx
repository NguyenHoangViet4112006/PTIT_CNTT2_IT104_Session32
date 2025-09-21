import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/b7_8";

export default function Login() {
    const registeredUser = useSelector((state: RootState) => state.auth.registeredUser);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (registeredUser) {
        setEmail(registeredUser.email);
        setPassword(registeredUser.password);
        }
    }, [registeredUser]);

    const handleLogin = () => {
        if (!email || !password) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
        }
        if (registeredUser && registeredUser.email === email && registeredUser.password === password) {
        alert("Đăng nhập thành công!");
        } else {
        alert("Sai thông tin đăng nhập!");
        }
    };

    return (
        <div>
        <h3>Đăng nhập</h3>
        <input
            type="email"
            placeholder="Nhập email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            type="password"
            placeholder="Nhập mật khẩu..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin} style={{ width: "100%" }}>
            Đăng nhập
        </button>
        </div>
    );
}
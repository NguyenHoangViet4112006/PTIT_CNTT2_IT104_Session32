import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../store/b7_8";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleRegister = () => {
            if (!email || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }
        dispatch(registerUser({ email, password }));
        alert("Đăng ký thành công!");
        navigate("/login");
    };

    return (
        <div>
        <h3>Đăng ký</h3>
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
        <button onClick={handleRegister}>
            Đăng ký
        </button>
        </div>
    );
}

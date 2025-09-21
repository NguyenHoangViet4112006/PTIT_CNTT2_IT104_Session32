import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/index2";

export default function ListUsers() {
    const users = useSelector((state: RootState) => state.users);
    return (
        <div>
        <h2>Danh sách người dùng</h2>
        <table>
            <thead>
            <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Giới tính</th>
                <th>Ngày sinh</th>
                <th>Địa chỉ</th>
                <th>Chức năng</th>
            </tr>
            </thead>
            <tbody>
            {users && users.length > 0 ? (
                users.map((user) => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.gender}</td>
                    <td>{user.dob}</td>
                    <td>{user.address}</td>
                    <td>
                    <button>Sửa</button>
                    <button>Xóa</button>
                    </td>
                </tr>
                ))
            ) : (
                <tr>
                </tr>
            )}
            </tbody>
        </table>
        </div>
    );
}
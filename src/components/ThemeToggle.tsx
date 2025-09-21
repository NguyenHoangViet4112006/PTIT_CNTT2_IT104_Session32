import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch, toggleTheme } from "../store/b6";

function ThemeApp() {
    const theme = useSelector((state: RootState) => state.theme);
    const dispatch = useDispatch<AppDispatch>();
    const appStyle = {
        backgroundColor: theme === "light" ? "#ffffff" : "#121212",
        color: theme === "light" ? "#000000" : "#ffffff",
        minHeight: "100vh",

    };

    return (
        <div style={appStyle}>
        <h1>Ứng dụng Dark/Light Mode</h1>
        <label>
            <input type="checkbox" checked={theme === "dark"} onChange={() => dispatch(toggleTheme())}/>
            Dark Mode
        </label>
        <p>Chế độ hiện tại: {theme}</p>
        </div>
    );
}

export default ThemeApp;

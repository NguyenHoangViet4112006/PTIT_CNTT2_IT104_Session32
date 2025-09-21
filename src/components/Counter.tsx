import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch, increment, decrement } from "../store/b3";

const Counter: React.FC = () => {
    const counter = useSelector((state: RootState) => state.counter.value);
    const dispatch = useDispatch<AppDispatch>();

    return (
        <div>
            <h2>Counter: {counter}</h2>
            <button onClick={() => dispatch(increment())} style={{ marginRight: "10px" }}>
                Tăng
            </button>
            <button onClick={() => dispatch(decrement())}>Giảm</button>
        </div>
    );
};

export default Counter;
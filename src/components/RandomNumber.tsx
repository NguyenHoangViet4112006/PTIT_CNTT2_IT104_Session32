import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch, addRandomNumber } from "../store/b4";

function RandomNumber() {
    const numbers = useSelector((state: RootState) => state.randomNumbers);
    const dispatch = useDispatch<AppDispatch>();
    const handleGenerate = () => {
        const randomNum = Math.floor(Math.random() * 100) + 1;
        dispatch(addRandomNumber(randomNum));
    };

    return (
        <div>
        <button onClick={handleGenerate}>Generate Random Number</button>
        <ul>
            {numbers.map((num, index) => (
            <li key={index}>{num}</li>
            ))}
        </ul>
        </div>
    );
}

export default RandomNumber;
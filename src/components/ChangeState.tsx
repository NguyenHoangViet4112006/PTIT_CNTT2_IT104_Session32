import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch, changeCompany } from "../store/b5";
function ChangeState() {
    const company = useSelector((state: RootState) => state.company);
    const dispatch = useDispatch<AppDispatch>();
    const handleChange = () => {
        dispatch(changeCompany());
    };
    return (
        <div>
        <h2>Company: {company}</h2>
        <button onClick={handleChange}>Change state</button>
        </div>
    );
}
export default ChangeState;
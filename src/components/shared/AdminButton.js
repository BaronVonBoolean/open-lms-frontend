import { useContext } from "react";
import { AppStateContext } from "../../context/stateContext";

function AdminButton({onClick, label}) {
    const appState = useContext(AppStateContext);
    return (
        <>
            {
                appState.userRoles.includes('admin') && 
                <button className="btn small admin-button" onClick={onClick}>
                    {label}
                </button>
            }
        </>

    );
}

export default AdminButton;
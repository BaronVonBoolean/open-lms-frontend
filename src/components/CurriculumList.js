import { useEffect, useState, useContext } from "react";
import "./CurriculumList.css";
import { useNavigate } from "react-router";
import { AppStateDispatchContext } from "../context/stateContext";

function CurriculumList() { 
    const navigate = useNavigate();
    const [curricula, setCurricula] = useState([]);
    const appStateDispatch = useContext(AppStateDispatchContext)

    useEffect(() => {
        fetch(`http://localhost:3000/curricula`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingCurricula => {
            setCurricula(incomingCurricula);
        })
    }, []);

    function handleCurriculumClick(curriculum) {
        appStateDispatch({
            type: "SET_CURRICULUM",
            payload: curriculum
        })
        navigate('/curriculum/' + curriculum.id);
    }

    return <div className="curriculum-list-container">
        <div>
            {
                curricula.map((curriculum) => (
                    <div className="list-item" key={curriculum.id} onClick={() => handleCurriculumClick(curriculum)} >
                        {curriculum.title}
                    </div>
                ))
            }
        </div>
    </div>;    
}

export default CurriculumList;
import { useEffect, useState } from "react";
import "./CurriculumList.css";
import { useNavigate } from "react-router";

function CurriculumList({userdata}) { 
    const navigate = useNavigate();
    const [curricula, setCurricula] = useState([]);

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
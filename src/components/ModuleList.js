import { useEffect, useState } from "react";
import "./ModuleList.css";

function ModuleList({curriculumId, onModuleSelect}) { 
    const [modules, setModules] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:3000/modules/byCurriculum/${curriculumId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingModules => {
            setModules(incomingModules);
        })
    }, []);

    function handleModuleClick(module) {
        onModuleSelect(module);
    }

    return <div className="list-container">
        {
            modules.map((module) => (
                <div className="list-item column-fullwidth" key={module.id} onClick={() => handleModuleClick(module)}>
                    {module.title}
                </div>
            ))
        }
    </div>;    
}

export default ModuleList;
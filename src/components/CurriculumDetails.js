import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router';
import ModuleList from './ModuleList';
import './CurriculumDetails.css';
import LessonList from './LessonList';
import { AppStateContext } from '../context/stateContext';

function CurriculumDetails() {   
    const { curriculumId } = useParams();
    const [curriculum, setCurriculum] = useState(null);
    const [selectedModule, setSelectedModule] = useState(null);
    const appState = useContext(AppStateContext)
    useEffect(() => {   
        fetch(`http://localhost:3000/curricula/${curriculumId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingCurriculum => {
            setCurriculum(incomingCurriculum);
        }).catch(error => {
            console.error('Error fetching curriculum details:', error);
        });
    }, []);
   
    function handleNewLesson() {
        // Logic to handle creating a new module
        alert('New Lesson functionality to be implemented.');
    }   

    function handleNewModule() {
        // Logic to handle creating a new module
        alert('New Module functionality to be implemented.');
    }   

    function handleModuleClick(module) {
        // Logic to handle module click
        setSelectedModule(module);
    }

    return (
            <>
            {
                !curriculum ? (
                    <p>Loading curriculum details...</p>
                ) : (
                    <section className="fullwidth fullheight column-center">
                        <h2>{curriculum.title}</h2>
                        <p  className="halfwidth">{curriculum.description}</p>
                            <section className="row-container row-center fullwidth">
                            <div className="list-container quarterwidth bg-gainsboro">
                                <h4 className="column-fullwidth list-header row-space-between">
                                    Modules in course:
                                    {appState.userRoles.includes('admin') ? <a className="btn small" onClick={handleNewModule}>+Module</a> : null}
                                </h4>
                                <ModuleList 
                                  onModuleSelect={handleModuleClick} 
                                  curriculumId={curriculumId}
                                />
                            </div>
                            <div className="list-container halfwidth bg-gainsboro">
                                <h4 className="column-fullwidth list-header row-space-between">
                                    Lessons in module:
                                    {appState.userRoles.includes('admin') ? <a className="btn small" onClick={handleNewLesson}>+ New Lesson</a> : null}
                                </h4>
                                {selectedModule ? <LessonList 
                                  module={selectedModule ? selectedModule : null }
                                /> : <p>Please select a module to view its lessons.</p>}
                            </div>
                        </section>
                    </section>
                )   
            }
            </>
    );  
}

export default CurriculumDetails;   
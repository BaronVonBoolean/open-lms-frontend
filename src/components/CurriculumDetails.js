import { useEffect, useState, useContext } from 'react';
import { useNavigate, useParams } from 'react-router';
import ItemList from './shared/ItemList';
import './CurriculumDetails.css';
import { AppStateContext } from '../context/stateContext';
import AdminButton from './shared/AdminButton';
import Markdown from 'react-markdown';
import MarkdownPanel from './shared/MarkdownPanel';
import ModuleService from '../services/ModuleService';

function CurriculumDetails() {   
    const navigate = useNavigate();
    const { curriculumId } = useParams();
    const [curriculum, setCurriculum] = useState(null);
    const [selectedModule, setSelectedModule] = useState(null);
    const appState = useContext(AppStateContext)

    const [modules, setModules] = useState([]);
    const [lessons, setLessons] = useState([]);

    useEffect(() => {
        ModuleService.getModulesByCurriculum(curriculumId)
        .then(incomingModules => {
            setModules(incomingModules);
        })
    }, []);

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
   
    useEffect(() => {
        selectedModule && fetch(`http://localhost:3000/lessons/byModule/${selectedModule.id}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingLessons => {
            console.log(incomingLessons);
            setLessons(incomingLessons);
        })
    }, [selectedModule]);

    function handleNewLesson() {
        // Logic to handle creating a new module
        navigate('/lesson/new')
    }   

    function handleNewModule() {
        // Logic to handle creating a new module
        navigate('/module/new')
    }   

    function handleModuleClick(module) {
        // Logic to handle module click
        setSelectedModule(module);
    }

    function handleLessonClick(lesson) {
        navigate('/lesson/' + lesson.id);
    }


    function handleEditCurriculum() {
        alert('editing curricula is not implemented yet.')
    }

    return (
            <>
            {
                !curriculum ? (
                    <p>Loading curriculum details...</p>
                ) : (
                    <section className="fullwidth fullheight column-center">
                        <h2>
                            {curriculum.title}
                            <AdminButton 
                                label="edit" 
                                onClick={handleEditCurriculum}
                            />
                        </h2>
                        <div className="halfwidth">
                            <MarkdownPanel
                                content={curriculum.description}
                                editable={false}
                            />
                        </div>
                        <section className="row-container row-center fullwidth">
                            <div className="list-container quarterwidth bg-gainsboro">
                                <h4 className="column-fullwidth list-header row-space-between">
                                    Modules
                                    <AdminButton 
                                        label="+module" 
                                        onClick={handleNewModule}
                                    />
                                </h4>
                                <ItemList 
                                  onItemSelect={handleModuleClick} 
                                  items={modules}
                                  mode="compact"
                                />
                            </div>
                            <div className="list-container halfwidth bg-gainsboro">
                                <h4 className="column-fullwidth list-header row-space-between">
                                    Lessons
                                    <AdminButton 
                                        label="+lesson" 
                                        onClick={handleNewLesson}
                                    />
                                </h4>
                                <ItemList 
                                    onItemSelect={handleLessonClick}
                                    items={lessons}
                                    mode="expanded"
                                />
                            </div>
                        </section>
                    </section>
                )   
            }
            </>
    );  
}

export default CurriculumDetails;   
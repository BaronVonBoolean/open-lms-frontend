import {useRef, useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router";
import { 
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    MDXEditor,
} from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
import './NewLesson.css';
import { AppStateContext } from "../context/stateContext";
import ModuleService from "../services/ModuleService";
import LessonService from '../services/LessonService';
import MarkdownPanel from "./shared/MarkdownPanel";

function NewLesson() {
    const navigate = useNavigate();
    const ref = useRef(null);
    const appState = useContext(AppStateContext)
    const [newLesson, setNewLesson] = useState({
        title: "Lesson title",
        description: "A brief description of this lesson.  **This can be Markdown.**",
        text: "# New Lesson \n\n\n Add your lesson markdown here."
    })

    const [modules, setModules] = useState([])
    const [selectedModule, setSelectedModule] = useState(null)

    useEffect(() => {
        if(appState.curriculum){ 
            ModuleService.getModulesByCurriculum(appState.curriculum.id)
            .then(modules => {
                setModules(modules);
            })
        } else {
            navigate(-1);
        }
    }, [])
    
    async function handleSaveButtonClick() {
        if(!selectedModule) {
            alert("Cannot save lesson: no module selected.  Every lesson must be associated with a module.")
            return;
        }
        await LessonService.postLesson(newLesson, selectedModule.id)
        alert("Lesson saved!")
    }

    function handleLoadButtonClick() {
        alert("Load button not implemented yet")
    }

    function handleModuleSelectChange(e) {
        const module = modules.filter(m => m.id === Number(e.target.value))
        setSelectedModule(module[0])
    }


    return (
        <div className="fullwidth fullheight column-center">
            <div className="halfwidth row-space-even">
                <button className="btn" onClick={handleSaveButtonClick}>Save</button>
                <button className="btn" onClick={handleLoadButtonClick}>Load</button>
            </div>
            <div className="halfwidth input-container">
                <label className="fullwidth" htmlFor="lesson-title">Title: </label>
                <input className="fullwidth" id="lesson-title" type="text" value={newLesson.title} onChange={(e) => setNewLesson({...newLesson, title: e.target.value})}></input>
                <label className="fullwidth" htmlFor="lesson-description">Description: </label>
                <MarkdownPanel 
                    className="fullwidth"
                    content={newLesson.description}
                    editable={true}
                    onSave={content => setNewLesson({...newLesson, description: content})}
                />
                <label className="fullwidth" htmlFor="lesson-module-select"> Module </label>
                <select onChange={e => handleModuleSelectChange(e)}>
                    <option value={null}>(select a module)</option>
                    {
                        modules.map(m => <option value={m.id}>{m.title}</option>)
                    }
                </select>
            </div>
            <label className="halfwidth" htmlFor="lesson-text">Lesson Content</label>
            <div className="halfwidth">
                <MarkdownPanel 
                    content={newLesson.text}
                    editable={true}
                    onSave={content => setNewLesson({...newLesson, text: content})}
                />
            </div>

        </div>
    );
}

export default NewLesson
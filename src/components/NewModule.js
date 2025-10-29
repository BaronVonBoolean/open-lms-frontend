import { useState, useContext } from "react";
import { AppStateContext } from "../context/stateContext";
import ModuleService from "../services/ModuleService";
import MarkdownPanel from "./shared/MarkdownPanel";
function NewModule() {
    const appState = useContext(AppStateContext)
    const [newModule, setNewModule] = useState({
        title: "Module title",
        description: "A brief description of this module",
    })

    async function handleSaveButtonClick() {
        const response = await ModuleService.postModule(newModule, appState.curriculum)
        console.log(response)
        alert('Module saved.');
    }

    return (
        <div className="fullwidth fullheight column-center">
            <h2>New Module</h2>
            <button className="btn" onClick={handleSaveButtonClick}>Save</button>
            <div className="halfwidth input-container">
                <div className="input-row fullwidth">
                    <label htmlFor="module-title">Title: </label>
                    <input 
                      id="lesson-title" 
                      type="text" 
                      value={newModule.title} 
                      onChange={(e) => setNewModule({...newModule, title: e.target.value})}
                    ></input>
                </div>
                <div className="input-row fullwidth">
                    <label htmlFor="lesson-description">Description: </label>
                    <MarkdownPanel 
                      className="fullwidth" 
                      content={newModule.description}
                      editable={true}
                      onSave={(content) => setNewModule({...newModule, description: content})}
                    />
                </div>
            </div>
        </div>
    )
}

export default NewModule;
import CurriculumService from "../services/CurriculumService";
import MarkdownPanel from "./shared/MarkdownPanel";
import { useState } from "react";

function NewCurriculum() {

  const [description, setDescription] = useState("## Description\n\nEnter curriculum description here.");
  const [name, setName] = useState("Curriculum Name");
  
  async function handleNewCurriculum(event) {
    event.preventDefault();

    const response = await CurriculumService.postCurriculum({
      name,
      description
    });

    alert('Curriculum created successfully!');
  }

  return (
    <div className="new-curriculum-container">
      <h2>Create New Curriculum</h2>
        <div>
          <label htmlFor="curriculum-name">Curriculum Name:</label>
          <input 
            className="fullwidth"
            type="text" 
            id="curriculum-name" 
            name="curriculum-name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <hr></hr>
        <MarkdownPanel
          content={description}
          editable={true}
          onSave={setDescription}
        />
        <button onClick={handleNewCurriculum}>Create Curriculum</button>
    </div>
  );
}

export default NewCurriculum;
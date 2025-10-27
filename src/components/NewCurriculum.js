function NewCurriculum() {

  async function handleNewCurriculum(event) {
    event.preventDefault();
    const curriculumName = event.target['curriculum-name'].value;
    const description = event.target['description'].value;

    const response = await fetch('http://localhost:3000/curricula', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'lms-auth-token': localStorage.getItem('lms-auth-token')
      },
      body: JSON.stringify({
        title: curriculumName,
        description: description
      }),
    });

    const result = await response.json();
    console.log(result);
    alert('Curriculum created successfully!');
  }

  return (
    <div className="new-curriculum-container">
      <h2>Create New Curriculum</h2>
        <form onSubmit={handleNewCurriculum}>
            <div>
                <label htmlFor="curriculum-name">Curriculum Name:</label>
                <input type="text" id="curriculum-name" name="curriculum-name" />
            </div>
            <div>
                <label htmlFor="description">Description:</label>
                <textarea id="description" name="description"></textarea>
            </div>
            <button type="submit">Create Curriculum</button>
        </form>     
    </div>
  );
}

export default NewCurriculum;
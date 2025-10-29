class CurriculumService {
    // Curriculum related service methods would go here

    async getCurricula() {
        const response = await fetch(`http://localhost:3000/curricula`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        return await response.json();
    }

    async postCurriculum(curriculumData) {
        const response = await fetch('http://localhost:3000/curricula', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            },
            body: JSON.stringify({
                title: curriculumData.name,
                description: curriculumData.description
            }),
        });
        return await response.json();
    }
}

export default new CurriculumService();
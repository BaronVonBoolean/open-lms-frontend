class ModuleService {
    async getModulesByCurriculum (curriculumId) {
        let response = await fetch(`http://localhost:3000/modules/byCurriculum/${curriculumId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })

        response = await response.json()
        return response;
    }
    async postModule(module, curriculum) {
        let response = await fetch('http://localhost:3000/modules/',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'lms-auth-token': localStorage.getItem('lms-auth-token')
                },
                body: JSON.stringify({
                    curriculumId: curriculum.id,
                    module: module
                })
            }
        )
        response = await response.json();
        return response;
    }
}

export default new ModuleService();
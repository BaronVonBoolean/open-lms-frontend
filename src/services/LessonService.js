class LessonService {
    async postLesson(lesson, moduleId) {
         const response = await fetch(`http://localhost:3000/lessons/`, {
            method: "POST",
            body: JSON.stringify({
                lesson: lesson,
                moduleId: moduleId
            }),
            headers: {
                'lms-auth-token': localStorage.getItem('lms-auth-token'),
                'Content-Type': 'application/json'
            }
        })
        return await response.json;
    }
}

export default new LessonService();
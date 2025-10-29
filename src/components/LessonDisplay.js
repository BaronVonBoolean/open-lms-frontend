import { useState, useEffect, useRef, useContext } from "react";
import { AppStateContext } from "../context/stateContext";
import { useParams } from "react-router";
import MarkdownPanel from "./shared/MarkdownPanel";
import "./LessonDisplay.css";


function LessonDisplay() {
    const ref = useRef(null)

    const { lessonId } = useParams();
    const [lesson, setLesson] = useState(null);
    const [isEditor, setIsEditor] = useState(false);

    const state = useContext(AppStateContext);

    useEffect(() => {   
        fetch(`http://localhost:3000/lessons/${lessonId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingLesson => {
            setLesson(incomingLesson);
        }).catch(error => {
            console.error('Error fetching lesson details:', error);
        });
    }, []);

    async function saveLesson(lessonContent) {
        const updatedLesson = {...lesson, text: lessonContent};
        let response = await fetch(`http://localhost:3000/lessons/${lessonId}`,{
            method: "PATCH",
            headers: { 
                'Content-Type': 'application/json',
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            },
            body: JSON.stringify({
                lesson: updatedLesson
            })
        })
        setLesson(updatedLesson);
        response = response.json()

    };

    return (
        (!lesson ? null : 
        <div className="halfwidth fullheight">
            <MarkdownPanel 
                content={lesson.text}
                editable={true}
                onSave={saveLesson}
            />
        </div>)
    );
}

export default LessonDisplay;

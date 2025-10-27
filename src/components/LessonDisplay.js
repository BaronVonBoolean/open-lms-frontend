import { useState, useEffect, useRef, useContext } from "react";
import { AppStateContext } from "../context/stateContext";
import { useParams } from "react-router";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import "./LessonDisplay.css";

import { 
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    MDXEditor,
} from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'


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
            console.log(incomingLesson);
            setLesson(incomingLesson);
        }).catch(error => {
            console.error('Error fetching lesson details:', error);
        });
    }, []);

    async function saveLesson() {
        const updatedLesson = {...lesson}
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
        response = response.json()

    };

    return (
        (!lesson ? null : 
        <div className="halfwidth fullheight">
            <h2>{lesson.title}</h2>
            {state.userRoles.includes('admin') && <button onClick={() => {
                if(isEditor) {
                    saveLesson();
                }
                setIsEditor(!isEditor);
            }} className="btn">{isEditor ? "save" : "edit"}</button>}
            <p>{lesson.description}</p>
            {isEditor ? 
            <div>
                <MDXEditor 
                    plugins={[
                        headingsPlugin(),
                        listsPlugin(),
                        quotePlugin(),
                        thematicBreakPlugin(),
                        markdownShortcutPlugin()
                    ]}
                    ref={ref} 
                    markdown={lesson.text} 
                    onChange={(incomingLesson) => {setLesson({...lesson, text: incomingLesson})}} 
                />
            </div> :
            <div>
                <Markdown remarkPlugins={[remarkGfm]}>{lesson.text}</Markdown>
            </div>
            }
        </div>)
    );
}

export default LessonDisplay;

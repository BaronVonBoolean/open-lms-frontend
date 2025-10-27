import { useEffect, useState } from "react";
import "./LessonList.css";
import { useNavigate } from "react-router";

function LessonList({module}) { 
    const navigate = useNavigate();
    const [lessons, setLessons] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:3000/lessons/byModule/${module.id}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token')
            }
        })
        .then(response => response.json())
        .then(incomingLessons => {
            console.log(incomingLessons);
            setLessons(incomingLessons);
        })
    }, [module]);

    function handleLessonClick(lesson) {
        navigate('/lesson/' + lesson.id);
    }

    return <div className="list-container column-fullwidth">
        {
            lessons
            .sort((l1,l2) => l1.title.charCodeAt(0) - l2.title[0].charCodeAt(0))
            .map((lesson) => (
                <div className="list-item column-fullwidth" key={lesson.id} onClick={() => handleLessonClick(lesson)} >
                    <h5>{lesson.title}</h5>
                    <p>{lesson.description}</p>
                </div>
            ))
        }
    </div>;    
}

export default LessonList;
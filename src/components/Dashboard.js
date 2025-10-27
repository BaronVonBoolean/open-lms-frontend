import { use, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useState, useContext } from "react";
import './Dashboard.css';
import CurriculumList from "./CurriculumList";
import { AppStateContext, AppStateDispatchContext } from "../context/stateContext";

function Dashboard() {
    const { userId } = useParams();

    const appState = useContext(AppStateContext)
    const appStateDispatch = useContext(AppStateDispatchContext);

    const navigate = useNavigate();

    function handleNewCurriculum() {
        navigate('/curriculum/new');
    }

    useEffect(() => {
        getUserData()
        .then(incomingUserData => {
            appStateDispatch({
                type: "SET_USER", 
                payload: incomingUserData
            })
        });
        getUserRoles()
        .then(incomingUserRoles => {
            appStateDispatch({
                type: "SET_ROLES",
                payload: incomingUserRoles.map(role => role.name)
            })
        })
    }, []);

    async function getUserData() {
        const user = await fetch(`http://localhost:3000/users/${userId}`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token') 
            }
        });
        return await user.json();
    };

    async function getUserRoles() {
        const roles = await fetch(`http://localhost:3000/roles`,{
            headers: { 
                'lms-auth-token': localStorage.getItem('lms-auth-token') 
            }
        });
        return await roles.json();
    }

    return <div className="dashboard-container">
        <header className="column-fullwidth">
            <h1>Welcome to your Dashboard, {appState.user && appState.user.name}!</h1>
            Roles: {appState.userRoles && appState.userRoles.join(', ')}  
        </header>
        <section className="dashboard-body fullwidth">
            <div className="list-container quarterwidth bg-gainsboro">
                <h4 className="list-header fullwidth row-space-between">
                    Your Courses:
                    {appState.userRoles.includes('admin') ? <a className="btn small" onClick={handleNewCurriculum}>+Curriculum</a> : null}
                </h4>
                <CurriculumList user={appState.user} roles={appState.userRoles}/>
            </div>
        </section>
        

    </div>;
}
export default Dashboard;
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useState, useContext } from "react";
import CurriculumService from "../services/CurriculumService";
import UserService from "../services/UserService";
import { AppStateContext, AppStateDispatchContext } from "../context/stateContext";
import ItemList from "./shared/ItemList";
import AdminButton from "./shared/AdminButton";
import './Dashboard.css';

function Dashboard() {
    const { userId } = useParams();
    const [curricula, setCurricula] = useState([]);

    const appState = useContext(AppStateContext)
    const appStateDispatch = useContext(AppStateDispatchContext);

    const navigate = useNavigate();

    function handleNewCurriculum() {
        navigate('/curriculum/new');
    }

    function handleCurriculumClick(curriculum) {
        appStateDispatch({
            type: "SET_CURRICULUM",
            payload: curriculum
        })
        navigate('/curriculum/' + curriculum.id);
    }

    useEffect(() => {
        CurriculumService.getCurricula()
        .then(incomingCurricula => {
            setCurricula(incomingCurricula);
        })
        UserService.getUser(userId)
        .then(incomingUserData => {
            appStateDispatch({
                type: "SET_USER", 
                payload: incomingUserData
            })
        });
        UserService.getUserRoles()
        .then(incomingUserRoles => {
            appStateDispatch({
                type: "SET_ROLES",
                payload: incomingUserRoles.map(role => role.name)
            })
        })
    }, []);

    return <div className="dashboard-container">
        <header className="fullwidth">
            <h1>Welcome to your Dashboard, {appState.user && appState.user.name}!</h1>
        </header>
        <section className="dashboard-body fullwidth">
            <div className="list-container quarterwidth bg-gainsboro">
                <h4 className="list-header fullwidth row-space-between">
                    Your Courses:
                    <AdminButton 
                        label="+curriculum" 
                        onClick={handleNewCurriculum}
                    />
                </h4>
                <ItemList
                    items={curricula}
                    onItemSelect={handleCurriculumClick}
                    mode="compact"
                />
            </div>
        </section>
        

    </div>;
}
export default Dashboard;
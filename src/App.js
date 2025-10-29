import logo from './logo.svg';
import Login from './components/Login';
import { useState, useEffect, useReducer } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Register from './components/Register';
import NewCurriculum from './components/NewCurriculum';
import CurriculumDetails from './components/CurriculumDetails';
import LessonDisplay from './components/LessonDisplay';
import Dashboard from './components/Dashboard';
import NewLesson from './components/NewLesson';
import NewModule from './components/NewModule';

import './App.css';
import { AppStateContext, AppStateDispatchContext, appStateReducer, initialAppState } from './context/stateContext';

function App() {

  const [appState, appStateDispatch] = useReducer(
    appStateReducer,
    initialAppState
  );

  return (
    <div className="App">
      <AppStateContext.Provider value={appState}>
        <AppStateDispatchContext.Provider value={appStateDispatch}>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard/:userId" element={<Dashboard />} />
              <Route path="/curriculum/new" element={<NewCurriculum />} />
              <Route path="/curriculum/:curriculumId" element={<CurriculumDetails />} />
              <Route path="lesson/:lessonId" element={<LessonDisplay />} />
              <Route path="lesson/new" element={<NewLesson />} />
              <Route path="module/new" element={<NewModule />} />
            </Routes>
          </BrowserRouter>
        </AppStateDispatchContext.Provider>
      </AppStateContext.Provider>
    </div>
  );
}

export default App;

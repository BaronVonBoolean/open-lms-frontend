import { createContext } from 'react';

export const AppStateContext = createContext(null);
export const AppStateDispatchContext = createContext(null);

export function appStateReducer(state, action) {
    switch (action.type) {
        case "SET_ROLES":
            return {
                ...state,
                userRoles: action.payload,
            };
        case "SET_USER":
            return {
                ...state,
                user: action.payload
            }
        case "SET_CURRICULUM":
            return {
                ...state,
                curriculum: action.payload
            }
        default:
            return state;
    }
}

export const initialAppState = {
    user: null,
    userRoles: [],
    curriculum: null,
}
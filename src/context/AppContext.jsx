import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Project State
    const [currentProject, setCurrentProject] = useState({
        id: null,
        videoFile: null,
        transcript: '',
        refinedTranscript: '',
        translations: {},
        clips: [],
        thumbnails: []
    });

    // Companion State
    const [companionHistory, setCompanionHistory] = useState([]);
    const [userProfile, setUserProfile] = useState({
        name: 'Creator',
        tone: 'Professional',
        goals: []
    });

    // Load from local storage on mount
    useEffect(() => {
        const savedProfile = localStorage.getItem('ghost_user_profile');
        if (savedProfile) {
            setUserProfile(JSON.parse(savedProfile));
        }

        const savedHistory = localStorage.getItem('ghost_companion_history');
        if (savedHistory) {
            setCompanionHistory(JSON.parse(savedHistory));
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('ghost_user_profile', JSON.stringify(userProfile));
    }, [userProfile]);

    useEffect(() => {
        localStorage.setItem('ghost_companion_history', JSON.stringify(companionHistory));
    }, [companionHistory]);

    const addToHistory = (message) => {
        setCompanionHistory(prev => [...prev, message]);
    };

    const updateProject = (updates) => {
        setCurrentProject(prev => ({ ...prev, ...updates }));
    };

    return (
        <AppContext.Provider value={{
            currentProject,
            updateProject,
            companionHistory,
            addToHistory,
            userProfile,
            setUserProfile
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);

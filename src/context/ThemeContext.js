import { useSQLiteContext } from "expo-sqlite";
import { createContext, useContext, useEffect, useState } from "react";
import { getThemeService, updateThemeService } from "../services/themeService.js";

const ThemeContext = createContext();

const DEFAULT_THEME = {
    greeting: 'Productivity',
    background_image: null,
    theme_color: '#000000'
};

export function ThemeProvider({ children }) {
    const db = useSQLiteContext();

    const [savedTheme, setSavedTheme] = useState(DEFAULT_THEME);
    const [draftTheme, setDraftTheme] = useState(DEFAULT_THEME);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadTheme();
    }, []);

    async function loadTheme() {
        try {
            const loaded = await getThemeService(db);

            if(loaded) {
                setDraftTheme(loaded);
                setSavedTheme(loaded);
            }            
        } catch (error) {
            console.error('Failed to load theme', error)
        } finally {
            setIsLoading(false);            
        }
    }

    function beginThemeEdit() {
        setDraftTheme({ ...savedTheme });
        setIsEditing(true);
    }

    function updateDraftTheme(key, value) {
        setDraftTheme(prev => ({
            ...prev,
            [key]: value
        }));
    }

    async function saveTheme() {
        await updateThemeService(db, draftTheme);
        
        setSavedTheme({ ...draftTheme })
        setIsEditing(false);
    }

    function discardTheme() {
        setDraftTheme({ ...savedTheme });
        setIsEditing(false);
    }

    const theme = isEditing ? draftTheme : savedTheme;

    return (
        <ThemeContext.Provider value={{
            theme,
            savedTheme,
            draftTheme,
            isEditing,
            isLoading,
            beginThemeEdit,
            updateDraftTheme,
            saveTheme,
            discardTheme
        }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
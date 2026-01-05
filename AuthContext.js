import React, { createContext, useState } from 'react';

// Contexte d'authentification pour gérer l'état de connexion
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);

    // Fonction de connexion (simulation)
    const login = (email, password) => {
        // Simulation d'authentification réussie
        setUser({ email, name: email.split('@')[0] });
        setIsAuthenticated(true);
    };

    // Fonction d'inscription (simulation)
    const register = (email, password) => {
        // Simulation d'inscription réussie
        setUser({ email, name: email.split('@')[0] });
        setIsAuthenticated(true);
    };

    // Fonction de déconnexion
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

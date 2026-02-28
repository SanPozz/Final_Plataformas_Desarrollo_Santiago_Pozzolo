"use client";

import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

const API_URL = 'http://localhost:4000/api/auth';

export const AuthProvider = ({children}) => {

    const [userSession, setUserSession] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        if (token && savedUser) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setUserSession(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (userData) => {
        const {email, password} = userData;

        if (!email || !password) {
            return { success: false, error: "Email y contrasena son requeridos" };
        }

        try {
            const response = await axios.post(`${API_URL}/login`, { email, password });

            if (response.status === 200 && response.data.token) {
                const token = response.data.token;
                const userData = response.data.user;
                
                const userSession = { email: userData.email, name: userData.name, role: userData.role, token };
                
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(userSession));
                
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                
                setUserSession(userSession);
                
                return { success: true, token };
            }

            return { success: false, error: "Error al iniciar sesion" };
            
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Error al iniciar sesion";
            return { 
                success: false, 
                error: errorMessage
            };
        }
    }

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        delete axios.defaults.headers.common['Authorization'];
        
        setUserSession(null);
        
        return { success: true };
    }

    const register = async (userData) => {
        const {name, email, password, confirmPassword} = userData;

        if (!email || !password || !name) {
            return { success: false, error: "Todos los campos son requeridos" };
        }

        if (password !== confirmPassword) {
            return { success: false, error: "Las contrasenas no coinciden" };
        }

        try {
            const response = await axios.post(`${API_URL}/register`, {
                name,
                email,
                password
            });

            if (response.status === 201 && response.data.token) {
                const token = response.data.token;
                const userData = response.data.user;
                
                const userSession = { email: userData.email, name: userData.name, role: userData.role, token };
                
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(userSession));
                
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                
                setUserSession(userSession);
                
                return { success: true, token };
            }

            return { success: false, error: "Error al registrar usuario" };

        } catch (error) {
            const errorMessage = error.response?.data?.error || "Error al registrar usuario";
            return { 
                success: false, 
                error: errorMessage
            };
        }
    }

    return (
        <AuthContext.Provider value={{ user: userSession, login, logout, register, loading }}>
            {children}
        </AuthContext.Provider>
    );

}

export const useAuth = () => useContext(AuthContext);

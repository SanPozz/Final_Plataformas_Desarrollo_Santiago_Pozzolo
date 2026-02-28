"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStrorage } from "../hooks/useLocalStorage";
import { useAuth } from "./AuthContext";

import axios from "axios";

const CategoryContext = createContext();

const API_URL = 'http://localhost:4000/api/categories';

export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const { user: userSession } = useAuth();

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) return;
      
      const response = await axios.get(API_URL, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setCategories(response.data);
    } catch (error) {
      console.error("Error al obtener categorias:", error);
    }
  };

  
  useEffect(() => {
    if (userSession) {
      fetchCategories();
    }
  }, [userSession]);

  const addCategory = async (categoryData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(API_URL, categoryData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setCategories([...categories, response.data]);
    } catch (error) {
      console.error("Error al agregar categoria:", error);
      throw error;
    }
  };

  const deleteCategory = async (categoryId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/${categoryId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setCategories(categories.filter(category => category.id !== categoryId));
    } catch (error) {
      console.error("Error al eliminar categoria:", error);
    }
  };

  return (
    <CategoryContext.Provider value={{ categories, addCategory, deleteCategory, fetchCategories }}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategories() {
  return useContext(CategoryContext);
}

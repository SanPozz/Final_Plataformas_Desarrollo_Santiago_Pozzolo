"use client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { getPriorityColor, getPriorityText, formatDate } from '../utils/taskUtils';
import axios from 'axios';

const TaskItem = ({ task, onTaskDeleted, onTaskUpdated }) => {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);

    const handleCardClick = () => {
        router.push(`/tasks/${task.id}`);
    };

    const handleToggleComplete = async (e) => {
        e.stopPropagation();
        
        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                console.error("No hay token de autenticacion");
                return;
            }

            const response = await axios.put(`http://localhost:4000/api/tasks/${task.id}`, {
                completed: !task.completed
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (onTaskUpdated) {
                onTaskUpdated(response.data);
            }
        } catch (error) {
            console.error("Error al actualizar la tarea:", error);
            alert("No se pudo actualizar la tarea. Intenta de nuevo.");
        }
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        setShowModal(true);
    };

    const handleConfirmDelete = async () => {
        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                console.error("No hay token de autenticacion");
                return;
            }

            await axios.delete(`http://localhost:4000/api/tasks/${task.id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setShowModal(false);
            
            if (onTaskDeleted) {
                onTaskDeleted(task.id);
            }
        } catch (error) {
            console.error("Error al eliminar la tarea:", error);
            alert("No se pudo eliminar la tarea. Intenta de nuevo.");
        }
    };

    const handleCancelDelete = (e) => {
        if (e) e.stopPropagation();
        setShowModal(false);
    };

    return (
        <>
            <div 
                className={`h-70 w-70 rounded-lg shadow-lg p-4 mb-4 flex flex-col justify-between cursor-pointer hover:shadow-xl transition-all border-2 ${
                    task.completed 
                        ? 'bg-gray-200 border-gray-400 opacity-75' 
                        : 'bg-white border-[#B3EFB2]'
                }`}
                onClick={handleCardClick}
            >
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <h2 className={`text-2xl font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                            {task.title}
                        </h2>
                        <div className="flex gap-2 flex-wrap justify-end">
                            {task.category && (
                                <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                    {task.category.name}
                                </span>
                            )}
                            {task.priority && (
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                                    {getPriorityText(task.priority)}
                                </span>
                            )}
                        </div>
                    </div>
                    
                    {task.dueDate && (
                        <p className="text-sm text-gray-600 mb-2">
                            {formatDate(task.dueDate, { month: 'short', day: 'numeric' })}
                        </p>
                    )}
                    
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700 line-clamp-3">
                            {task.description || "Sin descripcion"}
                        </p>
                    </div>
                    
                    {task.completed && (
                        <div className="mt-2 text-green-600 font-semibold text-sm">
                            Hecho
                        </div>
                    )}
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-200">
                    <button 
                        className={`flex-1 px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                            task.completed 
                                ? 'bg-gray-400 text-white hover:bg-gray-500' 
                                : 'bg-green-500 text-white hover:bg-green-600'
                        }`}
                        onClick={handleToggleComplete}
                    >
                        {task.completed ? 'No completada' : 'Marcar como completada'}
                    </button>
                    <button 
                        className="flex-1 bg-red-500 text-white px-3 py-2 text-sm font-semibold rounded-lg hover:bg-red-600 transition-all" 
                        onClick={handleDelete}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
            {showModal && typeof window !== "undefined" && createPortal(
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                    onClick={handleCancelDelete}
                >
                    <div 
                        className="bg-white rounded-lg p-8 shadow-lg flex flex-col items-center max-w-md"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">
                            ¿Estas seguro de que quieres eliminar esta tarea?
                        </h2>
                        <p className="text-gray-600 mb-6 text-center">Esta accion no se puede deshacer.</p>
                        <div className="flex gap-4">
                            <button 
                                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-semibold transition-all" 
                                onClick={handleConfirmDelete}
                            >
                                Eliminar
                            </button>
                            <button 
                                className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 font-semibold transition-all" 
                                onClick={handleCancelDelete}
                            >
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </> 
    );
}

export default TaskItem
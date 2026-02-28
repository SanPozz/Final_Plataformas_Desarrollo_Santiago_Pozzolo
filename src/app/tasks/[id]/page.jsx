"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import AsideNavBar from "../../components/AsideNavBar";
import { getPriorityColor, getPriorityText, formatDate } from "../../utils/taskUtils";
import { withAuth } from "../../hoc/authVerify";


const API_URL = 'http://localhost:4000/api/tasks';

const TaskDetailPage = ({ params }) => {
  const router = useRouter();
  const resolvedParams = use(params);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: "",
    completed: false
  });

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          router.push('/login');
          return;
        }

        const response = await axios.get(`${API_URL}/${resolvedParams.id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        setTask(response.data);
        setEditData({
          title: response.data.title,
          description: response.data.description || "",
          priority: response.data.priority || "",
          dueDate: response.data.dueDate ? new Date(response.data.dueDate).toISOString().split('T')[0] : "",
          completed: response.data.completed
        });
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener la tarea:", error);
        setError("No se pudo cargar la tarea");
        setLoading(false);
      }
    };

    fetchTask();
  }, [resolvedParams.id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.put(`${API_URL}/${resolvedParams.id}`, {
        ...editData,
        dueDate: editData.dueDate ? new Date(editData.dueDate).toISOString() : null
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      setTask(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Error al actualizar la tarea:", error);
      setError("No se pudo actualizar la tarea");
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Estas seguro de que quieres eliminar esta tarea?")) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      await axios.delete(`${API_URL}/${resolvedParams.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      router.push('/tasks');
    } catch (error) {
      console.error("Error al eliminar la tarea:", error);
      setError("No se pudo eliminar la tarea");
    }
  };

  const toggleCompleted = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.put(`${API_URL}/${resolvedParams.id}`, {
        completed: !task.completed
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      setTask(response.data);
      setEditData(prev => ({ ...prev, completed: !prev.completed }));
    } catch (error) {
      console.error("Error al actualizar el estado:", error);
      setError("No se pudo actualizar el estado");
    }
  };

  if (loading) {
    return (
      <div className="flex">
        <AsideNavBar />
        <div className="w-5/6 p-10 flex items-center justify-center">
          <div className="text-xl">Cargando tarea...</div>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="flex">
        <AsideNavBar />
        <div className="w-5/6 p-10">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error || "Tarea no encontrada"}
          </div>
          <button
            onClick={() => router.push('/tasks')}
            className="bg-[#001A23] text-white px-4 py-2 rounded hover:opacity-75"
          >
            Volver a las tareas
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <AsideNavBar />
      
      <div className="w-5/6 p-10 overflow-scroll h-screen">
        <button
          onClick={() => router.push('/tasks')}
          className="mb-6 text-[#001A23] hover:underline flex items-center gap-2"
        >
          ← Volver a las tareas
        </button>

        {!isEditing ? (
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4 flex-1">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={toggleCompleted}
                  className="w-6 h-6 cursor-pointer"
                />
                <h1 className={`text-3xl font-bold ${task.completed ? 'line-through text-gray-400' : ''}`}>
                  {task.title}
                </h1>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(task.priority)}`}>
                {getPriorityText(task.priority)}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">DESCRIPCION</h3>
              <p className="text-lg text-gray-700 whitespace-pre-wrap">
                {task.description || "Sin descripcion"}
              </p>
            </div>

            {task.dueDate && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-500 mb-2">FECHA DE VENCIMIENTO</h3>
                <p className="text-lg">
                  {formatDate(task.dueDate)}
                </p>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">ESTADO</h3>
              <p className={`text-lg font-semibold ${task.completed ? 'text-green-600' : 'text-yellow-600'}`}>
                {task.completed ? "Hecho" : "Pendiente"}
              </p>
            </div>

            <div className="border-t pt-4 mt-6">
              <p className="text-sm text-gray-500">
                Creada el {formatDate(task.createdAt, { month: 'short' })} • 
                Actualizada el {formatDate(task.updatedAt, { month: 'short' })}
              </p>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-[#B3EFB2] text-[#001A23] font-semibold px-6 py-2 rounded hover:bg-[#7A9E7E] transition-all"
              >
                Editar tarea
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white font-semibold px-6 py-2 rounded hover:bg-red-600 transition-all"
              >
                Eliminar tarea
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Editar Tarea</h2>
            
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Titulo</label>
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Descripcion</label>
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  className="w-full resize-none border border-gray-400 rounded px-3 py-2 h-32 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Prioridad</label>
                <select
                  value={editData.priority}
                  onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                  className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
                >
                  <option value="">Sin prioridad</option>
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha de vencimiento</label>
                <input
                  type="date"
                  value={editData.dueDate}
                  onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
                  className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editData.completed}
                  onChange={(e) => setEditData({ ...editData, completed: e.target.checked })}
                  className="w-5 h-5 cursor-pointer"
                />
                <label className="text-sm font-semibold text-gray-700">Marcar como completada</label>
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  type="submit"
                  className="bg-[#B3EFB2] text-[#001A23] font-semibold px-6 py-2 rounded hover:bg-[#7A9E7E] transition-all"
                >
                  Guardar cambios
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-[#001A23] text-white font-semibold px-6 py-2 rounded hover:opacity-75 transition-all"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default withAuth(TaskDetailPage);
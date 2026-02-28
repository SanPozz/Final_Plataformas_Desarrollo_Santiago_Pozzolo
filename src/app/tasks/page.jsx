"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import axios from "axios";

import AsideNavBar from "../components/AsideNavBar";

import ButtonAddTask from "../components/ButtonAddTask";
import FormAddTask from "../components/FormAddTask";

import ButtonAddCategory from "../components/ButtonAddCategory";
import FormAddCategory from "../components/FormAddCategory";

import TaskItem from "../components/TaskItem";

import { withAuth } from "../hoc/authVerify";
import { useCategories } from "../context/CategoryContext";

function Home() {

  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get('category');
  const router = useRouter();
  const { categories, deleteCategory } = useCategories();

  const [modalFormAddTask, setModalFormAddTask] = useState(false);
  const [modalFormAddCategory, setModalFormAddCategory] = useState(false);

  const [tasks, setTasks] = useState([]);

  const API_URL = 'http://localhost:4000/api/tasks';
  
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem('token');

        const url = selectedCategory 
          ? `${API_URL}?category=${encodeURIComponent(selectedCategory)}`
          : API_URL;

        const response = await axios.get(url, { 
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setTasks(response.data);
      } catch (error) {
        console.error("Error al obtener las tareas:", error);
      }
    };

    fetchTasks();
  }, [selectedCategory]);

  const handleTaskDeleted = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const handleDeleteCategory = async () => {
    if (!selectedCategory) return;
    
    try {
      
      const categoryToDelete = categories.find(c => c.name === selectedCategory);
      
      if (categoryToDelete) {
        if (confirm(`¿Estas seguro de que quieres eliminar la categoria "${selectedCategory}"?`)) {
          await deleteCategory(categoryToDelete.id);
          router.push('/tasks');
        }
      }
    } catch (error) {
      console.error("Error al eliminar la categoria:", error);
      alert("Error al eliminar la categoria");
    }
  };


  return (
    <div className="flex">

      <AsideNavBar />

      <div className="w-5/6 p-10 overflow-scroll h-screen">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Bienvenido a tu TODO LIST</h1>
            <p className="text-lg mt-2">
              {selectedCategory 
                ? `Mostrando tareas de: ${selectedCategory}` 
                : 'Aqui puedes gestionar tus tareas de manera eficiente.'}
            </p>
          </div>
          {selectedCategory && selectedCategory !== 'Tareas' && (
            <button
              onClick={handleDeleteCategory}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-colors duration-200 flex items-center gap-2"
              title={`Eliminar categoria "${selectedCategory}"`}
            >
              Eliminar categoria
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-6 mt-6 pb-15">
          {tasks.length === 0 ? (
            <div className="col-span-3 text-center text-gray-500 mt-10">
              <p className="text-xl">No hay tareas</p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onTaskDeleted={handleTaskDeleted}
                onTaskUpdated={handleTaskUpdated}
              />
            ))
          )}
        </div>
        <div className="fixed bottom-10 right-10 flex gap-4 bg-[#E8F1F2] p-4 rounded-2xl shadow-xl">
          <ButtonAddCategory modalOpen={modalFormAddCategory} setModalOpen={setModalFormAddCategory}/>
          <ButtonAddTask modalOpen={modalFormAddTask} setModalOpen={setModalFormAddTask} />
        </div>

      </div>

      {modalFormAddTask && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.50)] flex items-center justify-center z-50 transition-opacity duration-300" onClick={() => setModalFormAddTask(false)}>
          <div className="bg-white p-8 rounded-2xl shadow-lg min-w-75 scale-95 opacity-0 animate-modalIn" onClick={(e) => e.stopPropagation()}>
            <FormAddTask setModalOpen={setModalFormAddTask} onTaskAdded={handleTaskAdded} />
          </div>
        </div>
      )}

      {modalFormAddCategory && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.50)] flex items-center justify-center z-50 transition-opacity duration-300" onClick={() => setModalFormAddCategory(false)}>
          <div className="bg-white p-8 rounded-2xl shadow-lg min-w-75 scale-95 opacity-0 animate-modalIn" onClick={(e) => e.stopPropagation()}>
            <FormAddCategory setModalOpen={setModalFormAddCategory} />
          </div>
        </div>
      )}

      
      
    
    </div>
  );
}

export default withAuth(Home);

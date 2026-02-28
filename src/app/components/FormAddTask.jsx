import axios from "axios";

import { useCategories } from "../context/CategoryContext";

const FormAddTask = ({ setModalOpen, onTaskAdded }) => {

  const { categories } = useCategories();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title: e.target.title.value,
      description: e.target.description.value || null,
      priority: e.target.priority.value || null,
      dueDate: e.target.dueDate.value ? new Date(e.target.dueDate.value).toISOString() : null,
      categoryId: e.target.categoryId ? parseInt(e.target.categoryId.value) : null
    }

    const token = localStorage.getItem('token');

    axios.post('http://localhost:4000/api/tasks', formData, { 
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then((response) => {
        console.log('Tarea agregada:', response.data);
        
        if (onTaskAdded) {
          onTaskAdded(response.data);
        }
        
        setModalOpen(false);
      })
      .catch((error) => {
        console.error('Error al agregar tarea:', error);
      });
  }

  return (
    <div className="mt-4 flex justify-center items-center">
      
      <form className="flex flex-col gap-4 w-80" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-4 text-center">Agregar Nueva Tarea</h2>
        
        <input
          type="text"
          placeholder="Titulo de la tarea"
          name="title"
          id="title"
          className="border border-[#7A9E7E]-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
          required
        />

        <textarea
          placeholder="Descripcion de la tarea (opcional)"
          name="description"
          id="description"
          className="resize-none border border-[#7A9E7E]-400 rounded px-3 py-2 h-24 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
        ></textarea>

        <select name="categoryId"
                id="categoryId"
                className="border border-[#7A9E7E]-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]">
          
          <option value="">Sin categoria</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
          
        </select>

        <select 
          name="priority" 
          id="priority" 
          className="border border-[#7A9E7E]-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
        >
          <option value="">Sin prioridad</option>
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>

        <input
          type="date"
          name="dueDate"
          id="dueDate"
          className="border border-[#7A9E7E]-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
        />

        <div className="w-full flex justify-end mt-4">

          <button
            type="button"
            className="cursor-pointer bg-[#001A23] text-white font-semibold py-2 rounded mr-4 hover:opacity-75 transition-all px-3"
            onClick={() => setModalOpen(false)}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="cursor-pointer bg-[#B3EFB2] text-[#001A23] font-semibold py-2 rounded hover:bg-[#7A9E7E] transition-all px-3"
          >
            Agregar Tarea
          </button>

        </div>
        
      </form>

        
    </div>
  )

  
}

export default FormAddTask
import { useState } from "react";
import { useCategories } from "../context/CategoryContext";

const FormAddCategory = ({setModalOpen}) => {

    const { addCategory } = useCategories();
    const [categoryName, setCategoryName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            await addCategory({ name: categoryName });
            alert("Categoria agregada correctamente!");
            setModalOpen(false);
        } catch (err) {
            const errorMsg = err.response?.data?.details?.[0]?.message || err.response?.data?.error || "Error al agregar categoria";
            setError(errorMsg);
        }
    }

  return (
    <div className="mt-4 flex justify-center items-center">

        <form className="flex flex-col gap-4 w-80" onSubmit={handleSubmit}>
                        <h2 className="text-2xl font-bold mb-4 text-center">Agregar Nueva Categoria</h2>
                        
                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
                                {error}
                            </div>
                        )}
                        
                        <input
                            type="text"
                            placeholder="Nombre de la categoria"
                            className="w-full border border-[#7A9E7E]-400 rounded px-3 py-2 focus:outline-none focus:ring-3 focus:ring-[#B3EFB2]"
                            value={categoryName}
                            onChange={e => setCategoryName(e.target.value)}
                            required
                            minLength={3}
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
                    required
                >
                    Agregar Categoria
                </button>
            </div>
        </form>

    </div>
  )
}

export default FormAddCategory
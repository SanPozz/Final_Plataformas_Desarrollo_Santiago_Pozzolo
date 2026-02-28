

const ButtonAddCategory = ({ setModalOpen, modalOpen }) => {
  return (
    <button className=" p-3 rounded-2xl cursor-pointer bg-[#31493C] text-white hover:opacity-86 transition-all font-regular" onClick={() => setModalOpen(!modalOpen)}>
        Agregar Categoria
    </button>
  )
}

export default ButtonAddCategory
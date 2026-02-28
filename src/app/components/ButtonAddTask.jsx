"use client"

const ButtonAddTask = ({modalOpen, setModalOpen}) => {

  return (
    <button className=" p-3 rounded-2xl cursor-pointer bg-[#B3EFB2] text-[#001A23] hover:bg-[#7A9E7E] transition-all font-semibold" onClick={() => setModalOpen(!modalOpen)}>
      Agregar Tarea
    </button>
  )
}

export default ButtonAddTask
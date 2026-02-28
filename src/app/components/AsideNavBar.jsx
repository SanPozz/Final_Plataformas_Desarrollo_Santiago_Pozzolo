"use client"

import { useCategories } from "../context/CategoryContext"
import { useRouter, usePathname } from "next/navigation";

import { useAuth } from "../context/AuthContext";

const AsideNavBar = () => {

  const { logout, user } = useAuth();

  const { categories } = useCategories();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogOut = (e) => {
    e.preventDefault();
    const res = logout();
    if (res) {
      alert(`Logout exitoso. Hasta luego, ${user?.name}`);
      router.push('/login');
    } else {
      alert("Error al cerrar sesion");
    }
  }


  return (
    <aside className="w-1/6 h-screen bg-[#31493C] flex flex-col items-center pt-10 gap-6">

        <span className="text-lg font-bold px-2 border-b-2 text-[#E8F1F2]">TO-DO LIST</span>

        <a className="text-md text-[#E8F1F2] text-center w-full py-2 hover:bg-[#7A9E7E] transition-all cursor-pointer" onClick={() => {
              const params = new URLSearchParams(window.location.search);
              params.set("category", 'Tareas');
              router.push(`${pathname}?${params.toString()}`);
            }}>
          Tareas
          </a>

        {categories.map((category, index) => (
          <a
            key={index}
            className="text-md text-[#E8F1F2] text-center w-full py-2 hover:bg-[#7A9E7E] transition-all cursor-pointer"
            onClick={() => {
              const params = new URLSearchParams(window.location.search);
              params.set("category", category.name);
              router.push(`${pathname}?${params.toString()}`);
            }}
          >
            {category.name}
          </a>

        ))}

        <form onSubmit={handleLogOut} className="w-full flex justify-center ">
          <button type="submit" className="cursor-pointer mt-auto mb-10 bg-[#E8F1F2] text-[#31493C] px-4 py-2 rounded hover:bg-[#7A9E7E] hover:text-[#E8F1F2] transition-all">
            Cerrar Sesion
          </button>
        </form>


        {user?.role === 'admin' && (
          <div className="w-[80%] px-4 py-2 bg-[#B3EFB2] text-[#001A23] rounded text-center font-semibold cursor-pointer hover:bg-[#7A9E7E] transition-all" onClick={() => router.push('/admin')}>
            Panel de Admin
          </div>
        )}


    </aside>
  )
}

export default AsideNavBar
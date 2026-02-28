import Image from "next/image";
import Link from "next/link";

const NavBarLanding = () => {
  return (
    <nav className="w-full h-16 bg-[#31493C] flex justify-between items-center shadow-md fixed top-0 z-10 px-6">

        <ul className="flex justify-start items-center h-full">
            <li ><Link href="/" className="flex justify-center items-center"><Image alt="Logo TODO" src="/clipboard.png" className="ml-2 p-1 invert" width={40} height={40} /><span className="text-white font-semibold">TO-DO LIST</span></Link></li>
            
        </ul>

        <div>
            <Link href="/login" className="bg-[#B3EFB2] text-[#001A23] font-semibold py-2 px-4 rounded mr-4 hover:bg-[#9AD99A] transition-all">Login</Link>
            <Link href="/register" className="bg-[#E8F1F2] text-[#001A23] font-semibold py-2 px-4 rounded mr-4 hover:opacity-75 transition-all">Registrarse</Link>
        </div>

    </nav>
  )
}

export default NavBarLanding
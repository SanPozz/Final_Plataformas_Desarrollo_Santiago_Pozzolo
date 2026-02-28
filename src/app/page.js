"use client";

import Link from "next/link";
import NavBarLanding from "./components/NavBarLanding";
import Image from "next/image";

export default function Home() {


  return (
    <div className="">

      <NavBarLanding />

      <main className="h-[50vh] bg-[#E8F1F2] grid grid-cols-2 place-items-center">
        <div>
          <h1 className="text-4xl font-bold text-center mt-20 text-[#001A23]">Aplicacion de Gestion de Tareas</h1>
          <p className="text-center mt-4 text-lg text-[#31493C]">Organiza tus tareas en categorías de manera eficiente</p>
        </div>
        <div className="mt-10">
          <Image src="/to-do-list-svgrepo-com.svg" alt="Imagen de bienvenida" width={384} height={384} className="h-50"/>
        </div>
      </main>

      <section className="bg-[#7A9E7E] py-10 px-4 text-center my-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">¿Por qué usar nuestra aplicación?</h2>
          <p className="mb-6">Nuestra aplicación te permite gestionar tus tareas de manera sencilla y efectiva. Crea categorías personalizadas para organizar tus actividades diarias y mantenerte enfocado en lo que realmente importa.</p>
          <Link href="/login" className="bg-white text-[#001A23] font-semibold py-4 px-10 rounded hover:bg-[#E8F1F2] transition-all text-xl">Comienza Ahora</Link>
        </div>
      </section>

      <footer className="bg-[#31493C] text-white text-center py-4">
        <p>&copy; 2024 Final Plataformas de Desarrollo de Santiago Pozzolo. Todos los derechos reservados.</p>
      </footer>



    </div>
  );
}

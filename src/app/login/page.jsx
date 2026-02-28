"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { withGuest } from "../hoc/guestVerify";

function Login() {

    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const result = await login({ email, password });
            if (result.success) {
                router.push('/tasks');
            } else {
                alert(result.error || "Credenciales invalidas");
            }

        } catch (error) {
            alert("Error al iniciar sesion");
        }

    }
    
    return (
        <main className="min-h-[70vh] flex justify-center items-start py-16 bg-[#E8F1F2]">
            <div className="w-full max-w-md bg-[#31493C] text-[#E8F1F2] rounded-2xl p-8 shadow-[0_25px_60px_-10px_rgba(49,73,60,0.45)] border border-[#7A9E7E]">
                <h1 className="text-3xl font-semibold mb-6 tracking-wide text-center text-[#B3EFB2]">Iniciar sesión</h1>
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="example@email.com"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Contrasena</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="w-full px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="********"
                        />
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer mt-2 w-full bg-[#B3EFB2] text-[#001A23] font-semibold tracking-wide py-3 rounded-lg transition duration-300 hover:bg-[#7A9E7E] hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Ingresar
                    </button>
                </form>
                <p className="mt-6 text-sm opacity-80 text-center">
                    ¿No tenés cuenta?{' '}
                    <a href="/register" className="underline decoration-[#B3EFB2] hover:text-[#B3EFB2] transition">Registrate</a>
                </p>
            </div>
        </main>
    );
}

export default withGuest(Login);
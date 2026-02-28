"use client";

import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { withGuest } from '../hoc/guestVerify';

function Register() {
    const router = useRouter();
    const { register } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const formData = {
            name: e.target.name.value,
            email: e.target.email.value,
            password: e.target.password.value,
            confirmPassword: e.target.confirmPassword.value,
        };

        if (formData.password !== formData.confirmPassword) {
            setError("Las contrasenas no coinciden");
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError("La contrasena debe tener al menos 6 caracteres");
            setLoading(false);
            return;
        }

        if (!formData.email.includes('@')) {
            setError("El email no es valido");
            setLoading(false);
            return;
        }

        try {
            const result = await register(formData);
            if (result.success) {
                router.push('/tasks');
            } else {
                setError(result.error || "Error al registrar el usuario");
            }
        } catch (error) {
            setError("Error al registrar el usuario");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-[70vh] flex justify-center items-start py-16 bg-[#E8F1F2]">
            <div className="w-full max-w-md bg-[#31493C] text-[#E8F1F2] rounded-2xl p-8 shadow-[0_25px_60px_-10px_rgba(49,73,60,0.45)] border border-[#7A9E7E]">
                <h1 className="text-3xl font-semibold mb-6 tracking-wide text-center text-[#B3EFB2]">Registrarse</h1>
                
                {error && (
                    <div className="mb-4 p-3 bg-red-500 text-white rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Nombre</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="Tu nombre"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="example@email.com"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Contrasena</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            className="px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="********"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="confirmPassword" className="text-md font-medium uppercase tracking-wide text-[#B3EFB2]">Confirmar Contrasena</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            required
                            className="px-4 py-2.5 rounded-lg bg-[#E8F1F2] text-[#001A23] placeholder:opacity-60 outline-none border border-transparent focus:border-[#B3EFB2] focus:ring-2 focus:ring-[#B3EFB2] transition duration-300"
                            placeholder="********"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer mt-2 w-full bg-[#B3EFB2] text-[#001A23] font-semibold tracking-wide py-3 rounded-lg transition duration-300 hover:bg-[#7A9E7E] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
                <p className="mt-6 text-sm opacity-80 text-center">
                    ¿Ya tenes cuenta?{' '}
                    <a href="/login" className="underline decoration-[#B3EFB2] hover:text-[#B3EFB2] transition">Inicia sesion</a>
                </p>
            </div>
        </main>
    );
}

export default withGuest(Register);

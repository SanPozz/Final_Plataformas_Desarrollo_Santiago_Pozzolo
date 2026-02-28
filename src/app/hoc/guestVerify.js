'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export const withGuest = (WrappedComponent) => {
    const GuestComponent = (props) => {
        const { user: userSession, loading } = useAuth();
        const router = useRouter();

        useEffect(() => {
            if (!loading && userSession) {
                router.push("/tasks");
            }
        }, [userSession, loading, router]);

        if (loading) {
            return (
                <div className="flex items-center justify-center h-screen">
                    <p className="text-lg text-gray-600">Cargando...</p>
                </div>
            );
        }

        if (userSession) {
            return null;
        }
        
        return <WrappedComponent {...props} />;
    };

    GuestComponent.displayName = `withGuest(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

    return GuestComponent;
};

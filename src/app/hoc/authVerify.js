'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export const withAuth = (WrappedComponent) => {
    const AuthenticatedComponent = (props) => {
        const { user: userSession, loading } = useAuth();
        const router = useRouter();

        useEffect(() => {
            if (!loading && !userSession) {
                router.push("/login");
            }
        }, [userSession, loading, router]);

        if (loading) {
            return (
                <div className="flex items-center justify-center h-screen">
                    <p className="text-lg text-gray-600">Cargando...</p>
                </div>
            );
        }

        if (!userSession) {
            return null;
        }
        
        return <WrappedComponent {...props} />;
    };

    AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

    return AuthenticatedComponent;
};
import { Navigate, Outlet } from 'react-router';
import useAuth from '../hooks/useAuth';

interface ProtectedRouteProps {
    allowedRoles?: string[];
}

export default function ProtectedRoute({
    allowedRoles = [],
}: ProtectedRouteProps) {
    const { user, isAuthenticated, isLoading } = useAuth();

    if (isLoading) return <div>Loading...</div>;

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    if (
        !user ||
        (allowedRoles.length > 0 &&
            !user.roles.some((role) => allowedRoles.includes(role)))
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}

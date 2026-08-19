import type { User } from '../types';

export type AuthContextType = {
    isAuthenticated: boolean;
    isLoading: boolean;
    user?: User;
};

export default function useAuth(): AuthContextType {
    return {
        isAuthenticated: true, // Replace with actual authentication logic
        isLoading: false, // Replace with actual loading state logic
        user: undefined,
    };
}

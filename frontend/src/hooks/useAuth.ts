import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth';
import { getStoredToken, getStoredUser } from '@/lib/api';
import type { LoginRequest, SignupRequest, User } from '@/types/user';

export const useAuth = () => {
    const queryClient = useQueryClient();

    const {
        data: user,
        isLoading: isLoadingUser,
        error: userError
    } = useQuery({
        queryKey: ['user'],
        queryFn: () => {
            const storedUser = getStoredUser();
            const token = getStoredToken();
            return storedUser && token ? storedUser : null;
        },
        staleTime: Infinity
    });

    const loginMutation = useMutation({
        mutationFn: authService.login,
        onSuccess: (data) => {
            queryClient.setQueryData(['user'], data.user);
        },
        onError: (error) => {
            console.error('Login failed:', error);
        }
    });

    const registerMutation = useMutation({
        mutationFn: authService.register,
        onSuccess: (data) => {
            queryClient.setQueryData(['user'], data.user);
        },
        onError: (error) => {
            console.error('Registration failed:', error);
        }
    });

    const logoutMutation = useMutation({
        mutationFn: authService.logout,
        onSuccess: () => {
            queryClient.setQueryData(['user'], null);
            queryClient.clear();
        },
        onError: (error) => {
            console.error('Logout failed:', error);
        }
    });

    const login = async (credentials: LoginRequest) => {
        return loginMutation.mutateAsync(credentials);
    };

    const register = async (userData: SignupRequest) => {
        return registerMutation.mutateAsync(userData);
    };

    const logout = async () => {
        return logoutMutation.mutateAsync();
    };

    const isAuthenticated = !!user;
    const isLoading = isLoadingUser || loginMutation.isPending || registerMutation.isPending || logoutMutation.isPending;

    return {
        user: user as User | null,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
        loginError: loginMutation.error,
        registerError: registerMutation.error,
        logoutError: logoutMutation.error
    };
};
import { mockPaginatedUsers, mockUser } from '@/data/mockData';
import { api, buildQueryParams } from '@/lib/api';
import { mockApiDelay } from '@/lib/utils';
import type { PaginatedResponse } from '@/types/api';
import type { CreateUserRequest, GetUsersParams, User } from '@/types/user';

export const userService = {
    getUsers: async (params?: GetUsersParams): Promise<PaginatedResponse<User>> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getUsers ---', params);
            await mockApiDelay();
            
            let filteredUsers = mockPaginatedUsers.results;
            
            // Apply filters to mock data
            if (params?.name) {
                filteredUsers = filteredUsers.filter(user => 
                    user.name?.toLowerCase().includes(params.name!.toLowerCase())
                );
            }
            if (params?.role) {
                filteredUsers = filteredUsers.filter(user => user.role === params.role);
            }
            
            return {
                results: filteredUsers,
                page: params?.page || 1,
                limit: params?.limit || 10,
                totalPages: 1,
                totalResults: filteredUsers.length
            };
        }
        
        const queryString = buildQueryParams(params);
        const response = await api.get(`/users${queryString}`);
        return response.data;
    },

    getUserById: async (id: string): Promise<User> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getUserById ---', id);
            await mockApiDelay();
            const user = mockPaginatedUsers.results.find(u => u.id === id);
            if (!user) {
                throw new Error('User not found');
            }
            return user;
        }
        
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    createUser: async (userData: CreateUserRequest): Promise<User> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: createUser ---', userData);
            await mockApiDelay();
            return {
                ...mockUser,
                id: Math.random().toString(36).substr(2, 9),
                ...userData,
                isEmailVerified: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
        }
        
        const response = await api.post('/users', userData);
        return response.data;
    },

    updateUser: async (id: string, userData: Partial<User>): Promise<User> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: updateUser ---', id, userData);
            await mockApiDelay();
            const user = mockPaginatedUsers.results.find(u => u.id === id);
            if (!user) {
                throw new Error('User not found');
            }
            return {
                ...user,
                ...userData,
                updatedAt: new Date().toISOString()
            };
        }
        
        const response = await api.patch(`/users/${id}`, userData);
        return response.data;
    },

    deleteUser: async (id: string): Promise<void> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: deleteUser ---', id);
            await mockApiDelay();
            return;
        }
        
        await api.delete(`/users/${id}`);
    }
};
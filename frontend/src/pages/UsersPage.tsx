import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useUsers, useDeleteUser } from '@/hooks/useUsers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Users, Search, Plus, Edit, Trash2, Eye, LogOut } from 'lucide-react';
import type { GetUsersParams, UserRole } from '@/types/user';

export const UsersPage = () => {
    const { user: currentUser, logout } = useAuth();
    const [filters, setFilters] = useState<GetUsersParams>({
        page: 1,
        limit: 10,
    });
    const [searchTerm, setSearchTerm] = useState('');
    
    const { data: usersData, isLoading, error } = useUsers(filters);
    const deleteUserMutation = useDeleteUser();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleSearch = () => {
        setFilters(prev => ({
            ...prev,
            name: searchTerm || undefined,
            page: 1
        }));
    };

    const handleRoleFilter = (role: string) => {
        setFilters(prev => ({
            ...prev,
            role: role === 'all' ? undefined : role as UserRole,
            page: 1
        }));
    };

    const handleDeleteUser = async (userId: string) => {
        try {
            await deleteUserMutation.mutateAsync(userId);
        } catch (error) {
            console.error('Failed to delete user:', error);
        }
    };

    const isAdmin = currentUser?.role === 'ADMIN';

    if (!isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-center">Access Denied</CardTitle>
                        <CardDescription className="text-center">
                            You don't have permission to view this page.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <Button asChild>
                            <Link to="/dashboard">Go to Dashboard</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-blue-600 rounded-lg p-2">
                                <Users className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                                Users Management
                            </h1>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <div className="text-right">
                                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                        {currentUser?.name || 'User'}
                                    </p>
                                    <Badge variant={currentUser?.role === 'ADMIN' ? 'default' : 'secondary'}>
                                        {currentUser?.role}
                                    </Badge>
                                </div>
                            </div>
                            
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleLogout}
                                className="flex items-center gap-2"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Navigation */}
                <div className="mb-6">
                    <nav className="flex gap-2 text-sm">
                        <Link to="/dashboard" className="text-blue-600 hover:text-blue-500">
                            Dashboard
                        </Link>
                        <span className="text-slate-400">/</span>
                        <span className="text-slate-600 dark:text-slate-400">Users</span>
                    </nav>
                </div>

                {/* Filters and Actions */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="text-lg">User Management</CardTitle>
                        <CardDescription>
                            Manage users, roles, and permissions
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div className="flex flex-col gap-4 md:flex-row md:items-end">
                                <div className="flex-1 min-w-0">
                                    <Label htmlFor="search">Search Users</Label>
                                    <div className="flex gap-2 mt-1">
                                        <Input
                                            id="search"
                                            placeholder="Search by name or email..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="flex-1"
                                        />
                                        <Button onClick={handleSearch} size="icon">
                                            <Search className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                
                                <div>
                                    <Label htmlFor="role-filter">Filter by Role</Label>
                                    <Select onValueChange={handleRoleFilter} defaultValue="all">
                                        <SelectTrigger id="role-filter" className="w-[180px] mt-1">
                                            <SelectValue placeholder="All Roles" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Roles</SelectItem>
                                            <SelectItem value="ADMIN">Admin</SelectItem>
                                            <SelectItem value="USER">User</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <Button className="flex items-center gap-2">
                                <Plus className="h-4 w-4" />
                                Add User
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Users Table */}
                <Card>
                    <CardContent className="p-0">
                        {isLoading ? (
                            <div className="flex justify-center items-center py-12">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                    <p className="text-slate-600 dark:text-slate-400">Loading users...</p>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="flex justify-center items-center py-12">
                                <p className="text-red-600">Error loading users: {error.message}</p>
                            </div>
                        ) : !usersData?.results.length ? (
                            <div className="flex justify-center items-center py-12">
                                <div className="text-center">
                                    <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                                    <p className="text-slate-600 dark:text-slate-400">No users found</p>
                                </div>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>User</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {usersData.results.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell>
                                                <div>
                                                    <div className="font-medium">
                                                        {user.name || 'Unnamed User'}
                                                    </div>
                                                    <div className="text-sm text-slate-500">
                                                        {user.email}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={user.isEmailVerified ? 'default' : 'secondary'}>
                                                    {user.isEmailVerified ? 'Verified' : 'Pending'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm text-slate-500">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        asChild
                                                    >
                                                        <Link to={`/users/${user.id}`}>
                                                            <Eye className="h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    {user.id !== currentUser?.id && (
                                                        <AlertDialog>
                                                            <AlertDialogTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-red-600 hover:text-red-700"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitle>Delete User</AlertDialogTitle>
                                                                    <AlertDialogDescription>
                                                                        Are you sure you want to delete {user.name || user.email}? 
                                                                        This action cannot be undone.
                                                                    </AlertDialogDescription>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                    <AlertDialogAction
                                                                        onClick={() => handleDeleteUser(user.id)}
                                                                        className="bg-red-600 hover:bg-red-700"
                                                                        disabled={deleteUserMutation.isPending}
                                                                    >
                                                                        Delete
                                                                    </AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};
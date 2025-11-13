import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LogOut, User, Settings, Users } from 'lucide-react';

export const DashboardPage = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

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
                                Dashboard
                            </h1>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <div className="text-right">
                                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                        {user?.name || 'User'}
                                    </p>
                                    <div className="flex items-center justify-end gap-1">
                                        <Badge variant={user?.role === 'ADMIN' ? 'default' : 'secondary'}>
                                            {user?.role}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-2">
                                    <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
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
                {/* Welcome Section */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                        Welcome back, {user?.name || 'User'}!
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">
                        Here's what's happening with your account today.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Account Status
                            </CardTitle>
                            <User className="h-4 w-4 text-slate-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {user?.isEmailVerified ? 'Verified' : 'Pending'}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                {user?.isEmailVerified ? 'Email verified' : 'Email verification required'}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                User Role
                            </CardTitle>
                            <Settings className="h-4 w-4 text-slate-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {user?.role}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                {user?.role === 'ADMIN' ? 'Full access' : 'Standard access'}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Member Since
                            </CardTitle>
                            <Users className="h-4 w-4 text-slate-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Registration date'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>
                            Common tasks you can perform from here
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button variant="outline" className="justify-start h-auto p-4">
                                <User className="mr-3 h-5 w-5" />
                                <div className="text-left">
                                    <div className="font-medium">Update Profile</div>
                                    <div className="text-sm text-slate-500">Manage your account information</div>
                                </div>
                            </Button>
                            
                            <Button variant="outline" className="justify-start h-auto p-4" asChild>
                                <Link to="/settings">
                                    <Settings className="mr-3 h-5 w-5" />
                                    <div className="text-left">
                                        <div className="font-medium">Settings</div>
                                        <div className="text-sm text-slate-500">Configure your preferences</div>
                                    </div>
                                </Link>
                            </Button>

                            {user?.role === 'ADMIN' && (
                                <Button variant="outline" className="justify-start h-auto p-4" asChild>
                                    <Link to="/users">
                                        <Users className="mr-3 h-5 w-5" />
                                        <div className="text-left">
                                            <div className="font-medium">Manage Users</div>
                                            <div className="text-sm text-slate-500">View and manage user accounts</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};
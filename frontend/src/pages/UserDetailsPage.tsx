import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useUser } from '@/hooks/useUsers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, User, Mail, Calendar, Shield, CheckCircle, XCircle, LogOut } from 'lucide-react';

export const UserDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const { user: currentUser, logout } = useAuth();
    const { data: user, isLoading, error } = useUser(id!);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout failed:', error);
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
                                <User className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                                User Details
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
                        <Link to="/users" className="text-blue-600 hover:text-blue-500">
                            Users
                        </Link>
                        <span className="text-slate-400">/</span>
                        <span className="text-slate-600 dark:text-slate-400">
                            {user?.name || 'User Details'}
                        </span>
                    </nav>
                </div>

                {/* Back Button */}
                <div className="mb-6">
                    <Button variant="outline" asChild>
                        <Link to="/users" className="flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Users
                        </Link>
                    </Button>
                </div>

                {/* Content */}
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                            <p className="text-slate-600 dark:text-slate-400">Loading user details...</p>
                        </div>
                    </div>
                ) : error ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <p className="text-red-600">Error loading user: {error.message}</p>
                        </CardContent>
                    </Card>
                ) : !user ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <p className="text-slate-600 dark:text-slate-400">User not found</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* User Profile Card */}
                        <div className="lg:col-span-1">
                            <Card>
                                <CardHeader className="text-center">
                                    <div className="mx-auto bg-blue-100 dark:bg-blue-900 rounded-full p-4 mb-4 w-fit">
                                        <User className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <CardTitle className="text-2xl">
                                        {user.name || 'Unnamed User'}
                                    </CardTitle>
                                    <CardDescription className="flex items-center justify-center gap-2">
                                        <Mail className="h-4 w-4" />
                                        {user.email}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Role</span>
                                        <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                                            {user.role}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Email Status</span>
                                        <Badge variant={user.isEmailVerified ? 'default' : 'destructive'}>
                                            {user.isEmailVerified ? (
                                                <><CheckCircle className="h-3 w-3 mr-1" /> Verified</>
                                            ) : (
                                                <><XCircle className="h-3 w-3 mr-1" /> Pending</>
                                            )}
                                        </Badge>
                                    </div>
                                    <Separator />
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar className="h-4 w-4 text-slate-500" />
                                            <span className="text-slate-500">Joined</span>
                                            <span className="font-medium">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Shield className="h-4 w-4 text-slate-500" />
                                            <span className="text-slate-500">Last updated</span>
                                            <span className="font-medium">
                                                {new Date(user.updatedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* User Details and Actions */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Account Information */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Account Information</CardTitle>
                                    <CardDescription>
                                        User account details and settings
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Full Name
                                            </label>
                                            <p className="text-sm bg-slate-50 dark:bg-slate-800 rounded px-3 py-2">
                                                {user.name || 'Not provided'}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Email Address
                                            </label>
                                            <p className="text-sm bg-slate-50 dark:bg-slate-800 rounded px-3 py-2">
                                                {user.email}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                User Role
                                            </label>
                                            <p className="text-sm bg-slate-50 dark:bg-slate-800 rounded px-3 py-2">
                                                {user.role}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                Account Status
                                            </label>
                                            <p className="text-sm bg-slate-50 dark:bg-slate-800 rounded px-3 py-2">
                                                {user.isEmailVerified ? 'Active' : 'Pending Verification'}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Actions */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Actions</CardTitle>
                                    <CardDescription>
                                        Manage this user's account
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex flex-wrap gap-3">
                                        <Button variant="outline">
                                            Edit User
                                        </Button>
                                        <Button variant="outline">
                                            Reset Password
                                        </Button>
                                        {!user.isEmailVerified && (
                                            <Button variant="outline">
                                                Send Verification
                                            </Button>
                                        )}
                                        {user.id !== currentUser?.id && (
                                            <Button variant="destructive">
                                                Suspend Account
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};
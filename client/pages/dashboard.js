import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import TaskList from '../components/TaskList';
import Head from 'next/head';

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Dashboard - Task Manager</title>
      </Head>
      <Layout title="Dashboard - Task Manager">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.username}!
            </h2>
            <p className="text-gray-600">
              Manage your tasks and stay organized. Create, edit, and track your progress.
            </p>
          </div>

          {/* Task Management */}
          <TaskList />
        </div>
      </Layout>
    </>
  );
}

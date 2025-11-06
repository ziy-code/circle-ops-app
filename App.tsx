import React from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import ReportsPage from './pages/ReportsPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { Package, Settings, FileText, LayoutDashboard, LogOut } from 'lucide-react';

const MainLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin', icon: Settings, label: 'Admin' },
    { to: '/reports', icon: FileText, label: 'Batch Reports' },
  ];

  return (
    <aside className="w-16 md:w-64 bg-white text-gray-800 flex flex-col border-r">
      <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b">
         <Package className="h-8 w-8 text-indigo-600" />
         <span className="hidden md:inline ml-3 text-lg font-bold">Circle Ops</span>
      </div>
      <nav className="flex-1 px-2 md:px-4 py-4 space-y-2">
        {navItems.map(item => (
            <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center p-3 md:p-2 rounded-lg transition-colors duration-200 ${
                    location.pathname === item.to
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
                <item.icon className="h-6 w-6 mx-auto md:mx-0" />
                <span className="hidden md:inline ml-4 font-medium">{item.label}</span>
            </NavLink>
        ))}
      </nav>
      <div className="p-2 md:p-4 border-t">
          <button
            onClick={logout}
            className="w-full flex items-center p-3 md:p-2 rounded-lg transition-colors duration-200 text-gray-600 hover:bg-red-50 hover:text-red-700"
          >
              <LogOut className="h-6 w-6 mx-auto md:mx-0" />
              <span className="hidden md:inline ml-4 font-medium">Logout</span>
          </button>
      </div>
    </aside>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/*" element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            } />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
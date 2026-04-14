import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { RoleBasedRoute } from './routes/RoleBasedRoute';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ExplorePage } from './pages/ExplorePage';

import { DashboardLayout } from './layouts/DashboardLayout';

import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentMesses } from './pages/student/StudentMesses';
import { StudentOrders } from './pages/student/StudentOrders';
import { StudentSubscriptions } from './pages/student/StudentSubscriptions';

import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { OwnerMess } from './pages/owner/OwnerMess';
import { OwnerMenu } from './pages/owner/OwnerMenu';
import { OwnerOrders } from './pages/owner/OwnerOrders';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminMesses } from './pages/admin/AdminMesses';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{
        style: { borderRadius: '10px', background: '#333', color: '#fff' }
      }} />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/explore" element={<ExplorePage />} />

          {/* Protected Routes - Dashboards */}
          <Route path="/dashboard/student" element={
            <RoleBasedRoute allowedRoles={['student']}>
              <DashboardLayout role="student" />
            </RoleBasedRoute>
          }>
            <Route index element={<StudentDashboard />} />
            <Route path="messes" element={<StudentMesses />} />
            <Route path="orders" element={<StudentOrders />} />
            <Route path="subscriptions" element={<StudentSubscriptions />} />
            <Route path="settings" element={<div className="p-8 bg-white rounded-2xl"><h2 className="text-2xl font-bold">Settings</h2></div>} />
          </Route>

          <Route path="/dashboard/owner" element={
            <RoleBasedRoute allowedRoles={['owner']}>
              <DashboardLayout role="owner" />
            </RoleBasedRoute>
          }>
            <Route index element={<OwnerDashboard />} />
            <Route path="mess" element={<OwnerMess />} />
            <Route path="menu" element={<OwnerMenu />} />
            <Route path="orders" element={<OwnerOrders />} />
            <Route path="students" element={<div className="p-8 bg-white rounded-2xl"><h2 className="text-2xl font-bold">Students</h2></div>} />
            <Route path="settings" element={<div className="p-8 bg-white rounded-2xl"><h2 className="text-2xl font-bold">Settings</h2></div>} />
          </Route>

          <Route path="/dashboard/admin" element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <DashboardLayout role="admin" />
            </RoleBasedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="approvals" element={<AdminMesses />} />
          </Route>

          {/* Fallback routing */}
          <Route path="/unauthorized" element={
            <div className="min-h-screen flex items-center justify-center bg-cream">
               <div className="text-center">
                 <h1 className="text-4xl font-bold text-gray-900 mb-4">Unauthorized</h1>
                 <p className="text-gray-600">You don't have permission to access this page.</p>
               </div>
            </div>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

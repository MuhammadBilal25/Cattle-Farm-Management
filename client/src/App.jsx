import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import PublicInfo from './pages/PublicInfo';
import { publicPages } from './pages/publicPages';
import FarmDetails from './pages/FarmDetails';
import CattleList from './pages/CattleList';
import CattleForm from './pages/CattleForm';
import HealthList from './pages/HealthList';
import HealthForm from './pages/HealthForm';
import MilkList from './pages/MilkList';
import MilkForm from './pages/MilkForm';
import InventoryList from './pages/InventoryList';
import InventoryForm from './pages/InventoryForm';
import FinanceList from './pages/FinanceList';
import FinanceForm from './pages/FinanceForm';
import TaskList from './pages/TaskList';
import TaskForm from './pages/TaskForm';
import StaffList from './pages/StaffList';
import { MANAGEMENT_ROLES, INVENTORY_EDIT_ROLES, FINANCE_ROLES } from './utils/roles';

// Protected Route Component
const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (roles && user && !roles.includes(user.role)) {
    // If user role is not allowed, redirect to dashboard
    return <Navigate to="/dashboard" />;
  }

  return children;
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        {publicPages.map(({ path, ...page }) => (
          <Route key={path} path={path} element={<PublicInfo {...page} />} />
        ))}

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Staff Management */}
        <Route
          path="/staff"
          element={
            <ProtectedRoute roles={['Admin', 'Manager']}>
              <StaffList />
            </ProtectedRoute>
          }
        />

        {/* Cattle Management */}
        <Route
          path="/cattle"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <CattleList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cattle/add"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <CattleForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cattle/edit/:id"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <CattleForm />
            </ProtectedRoute>
          }
        />

        {/* Health Management */}
        <Route
          path="/health"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <HealthList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/health/add"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <HealthForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/health/edit/:id"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Vet']}>
              <HealthForm />
            </ProtectedRoute>
          }
        />

        {/* Milk Production */}
        <Route
          path="/milk"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Worker']}>
              <MilkList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/milk/add"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Worker']}>
              <MilkForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/milk/edit/:id"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Worker']}>
              <MilkForm />
            </ProtectedRoute>
          }
        />

        {/* Inventory Management */}
        <Route
          path="/inventory"
          element={
            <ProtectedRoute roles={['Admin', 'Manager', 'Worker', 'Accountant', 'Vet']}>
              <InventoryList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inventory/add"
          element={
            <ProtectedRoute roles={MANAGEMENT_ROLES}>
              <InventoryForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inventory/edit/:id"
          element={
            <ProtectedRoute roles={INVENTORY_EDIT_ROLES}>
              <InventoryForm />
            </ProtectedRoute>
          }
        />

        {/* Financial Management */}
        <Route
          path="/finance"
          element={
            <ProtectedRoute roles={FINANCE_ROLES}>
              <FinanceList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/add"
          element={
            <ProtectedRoute roles={FINANCE_ROLES}>
              <FinanceForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/edit/:id"
          element={
            <ProtectedRoute roles={FINANCE_ROLES}>
              <FinanceForm />
            </ProtectedRoute>
          }
        />

        {/* Tasks Management */}
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TaskList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks/add"
          element={
            <ProtectedRoute roles={MANAGEMENT_ROLES}>
              <TaskForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks/edit/:id"
          element={
            <ProtectedRoute>
              <TaskForm />
            </ProtectedRoute>
          }
        />

        {/* Farm Details */}
        <Route
          path="/farm-details"
          element={
            <ProtectedRoute>
              <FarmDetails />
            </ProtectedRoute>
          }
        />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;

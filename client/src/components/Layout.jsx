import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, ClipboardList, Activity, Droplet, Package, DollarSign, LogOut, Menu, X, CheckSquare, Info } from 'lucide-react';
import Button from './common/Button';

import logo from '../assets/logo2.png';

const Layout = ({ children }) => {
    // ... existing hook calls ...
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navItems = [
        { label: 'Dashboard', path: '/dashboard', icon: <Home size={24} /> },
        { label: 'Staff', path: '/staff', icon: <Users size={24} />, allowedRoles: ['Admin', 'Manager'] },
        { label: 'Cattle', path: '/cattle', icon: <ClipboardList size={24} />, allowedRoles: ['Admin', 'Manager', 'Vet'] },
        { label: 'Health', path: '/health', icon: <Activity size={24} />, allowedRoles: ['Admin', 'Manager', 'Vet'] },
        { label: 'Milk', path: '/milk', icon: <Droplet size={24} />, allowedRoles: ['Admin', 'Manager', 'Worker'] },
        { label: 'Inventory', path: '/inventory', icon: <Package size={24} />, allowedRoles: ['Admin', 'Manager', 'Worker', 'Accountant', 'Vet'] },
        { label: 'Finance', path: '/finance', icon: <DollarSign size={24} />, allowedRoles: ['Admin', 'Accountant'] },
        { label: 'Tasks', path: '/tasks', icon: <CheckSquare size={24} /> },
        { label: 'Farm Details', path: '/farm-details', icon: <Info size={24} /> },
    ];

    return (
        <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8f9fa' }}>
            {/* Sidebar */}
            <aside style={{
                width: isSidebarOpen ? '260px' : '80px',
                backgroundColor: 'white',
                borderRight: '1px solid #eee',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width 0.3s ease',
                position: 'fixed',
                height: '100%',
                zIndex: 100,
                overflow: 'hidden' // Prevent scrolling
            }}>
                <div style={{ padding: isSidebarOpen ? '1rem' : '1rem 0', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '70px', position: 'relative' }}>
                    {isSidebarOpen ? (
                        <>
                            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                                <h2 style={{ fontSize: '1.5rem', color: '#1b5e20', margin: 0, fontWeight: '900', letterSpacing: '-0.5px' }}>Cattle Corner</h2>
                            </div>
                            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666', padding: 0, position: 'absolute', right: '1rem' }}>
                                <X size={20} />
                            </button>
                        </>
                    ) : (
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#333', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', borderRadius: '4px' }}>
                            <Menu size={24} />
                        </button>
                    )}
                </div>

                <nav style={{
                    flex: 1,
                    padding: '0.5rem',
                    overflow: 'hidden' // Ensure it doesn't push footer out
                }}>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {navItems.map((item) => {
                            const isAllowed = !item.allowedRoles || (user && item.allowedRoles.includes(user.role));
                            const isActive = location.pathname.startsWith(item.path);

                            return (
                                <li key={item.path} style={{ marginBottom: '2px' }}>
                                    {isAllowed ? (
                                        <Link
                                            to={item.path}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                padding: '0.5rem 0.8rem',
                                                borderRadius: '8px',
                                                textDecoration: 'none',
                                                color: isActive ? 'var(--primary-color)' : '#666',
                                                backgroundColor: isActive ? '#e8f5e9' : 'transparent',
                                                fontWeight: isActive ? '600' : 'normal',
                                                justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                                                gap: isSidebarOpen ? '0.8rem' : 0
                                            }}
                                            title={!isSidebarOpen ? item.label : ''}
                                        >
                                            {item.icon}
                                            {isSidebarOpen && <span>{item.label}</span>}
                                        </Link>
                                    ) : (
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                padding: '0.5rem 0.8rem',
                                                borderRadius: '8px',
                                                color: '#bbb', // Grayed out
                                                backgroundColor: 'transparent',
                                                cursor: 'not-allowed', // Not clickable
                                                justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                                                gap: isSidebarOpen ? '0.8rem' : 0,
                                                opacity: 0.6
                                            }}
                                            title={!isSidebarOpen ? item.label : ''}
                                        >
                                            {item.icon}
                                            {isSidebarOpen && <span>{item.label}</span>}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div style={{ padding: '1rem', borderTop: '1px solid #eee' }}>
                    <Button
                        variant="ghost"
                        onClick={handleLogout}
                        style={{ width: '100%', justifyContent: isSidebarOpen ? 'flex-start' : 'center', color: '#d32f2f' }}
                    >
                        <LogOut size={isSidebarOpen ? 24 : 28} style={{ marginRight: isSidebarOpen ? '0.5rem' : 0 }} />
                        {isSidebarOpen && 'Logout'}
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{
                flex: 1,
                marginLeft: isSidebarOpen ? '260px' : '80px',
                transition: 'margin-left 0.3s ease',
                padding: '2rem',
                overflowY: 'auto'
            }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>
                            {navItems.find(i => location.pathname.startsWith(i.path))?.label || 'Dashboard'}
                        </h2>
                        <p style={{ color: '#666', marginTop: '0.25rem' }}>Welcome back, {user?.name}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {/* Could put global actions or notifications here */}
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
};

export default Layout;

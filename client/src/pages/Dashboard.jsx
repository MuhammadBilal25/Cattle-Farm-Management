import { FINANCE_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import UserManagement from './UserManagement';
import { api } from '../utils/api';
import {
    Activity, Droplet, Package, ClipboardList, DollarSign, CheckSquare,
    TrendingUp, TrendingDown, AlertTriangle
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const Dashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        if (user?.role) {
            fetchStats();
        }
    }, []);

    useEffect(() => {
        const preference = matchMedia('(prefers-reduced-motion: reduce)');
        const update = (event) => setReducedMotion(event.matches);
        preference.addEventListener('change', update);
        return () => preference.removeEventListener('change', update);
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const data = await api.get('/api/reports/dashboard');
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch dashboard stats', error);
        } finally {
            setLoading(false);
        }
    };

    const modules = [
        { title: 'Cattle', desc: 'Manage herd', icon: <ClipboardList size={28} color="var(--primary-color)" />, path: '/cattle', allowedRoles: ['Admin', 'Manager', 'Vet'] },
        { title: 'Health', desc: 'Vaccinations', icon: <Activity size={28} color="#e91e63" />, path: '/health', allowedRoles: ['Admin', 'Manager', 'Vet'] },
        { title: 'Milk', desc: 'Production', icon: <Droplet size={28} color="#03a9f4" />, path: '/milk', allowedRoles: ['Admin', 'Manager', 'Worker'] },
        { title: 'Inventory', desc: 'Supplies', icon: <Package size={28} color="#ff9800" />, path: '/inventory', allowedRoles: ['Admin', 'Manager', 'Worker', 'Accountant', 'Vet'] },
        { title: 'Finance', desc: 'Accounts', icon: <DollarSign size={28} color="#4caf50" />, path: '/finance', allowedRoles: FINANCE_ROLES },
        { title: 'Tasks', desc: 'Work', icon: <CheckSquare size={28} color="#607d8b" />, path: '/tasks' },
    ];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0);
    };

    if (activeTab === 'users' && user?.role === 'Admin') {
        return (
            <Layout>
                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                        onClick={() => setActiveTab('overview')}
                        style={{ background: 'none', border: 'none', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        &larr; Back to Overview
                    </button>
                </div>
                <UserManagement />
            </Layout>
        );
    }

    // Chart Data Preparation
    const milkChartData = {
        labels: stats?.milk?.trends?.map(d => new Date(d.date).toLocaleDateString()) || [],
        datasets: [
            {
                label: 'Milk Production (Liters)',
                data: stats?.milk?.trends?.map(d => d.total_liters) || [],
                borderColor: '#488969',
                backgroundColor: 'rgba(72, 137, 105, 0.2)',
                tension: 0.3,
            },
        ],
    };

    // Expense Pie Chart Data
    const expenseChartData = {
        labels: stats?.finance?.expenseBreakdown?.map(item => item.category) || [],
        datasets: [
            {
                data: stats?.finance?.expenseBreakdown?.map(item => item.total) || [],
                backgroundColor: [
                    '#38684f',
                    '#78a38c',
                    '#bd9647',
                    '#6f899a',
                    '#a46d58',
                    '#9c82ac'
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <Layout>
            <section className="dashboard-banner">
                <div>
                    <h1>{user?.farmName || 'Farm Overview'}</h1>
                    <p>Welcome back{user?.name ? ', ' + user.name : ''}.</p>
                </div>
                {user?.role === 'Admin' && (
                    <button type="button" className="site-button" onClick={() => navigate('/staff')}>Manage Users</button>
                )}
            </section>

            {loading ? (
                <div>Loading dashboard...</div>
            ) : (
                <>
                    {/* Top Row: Key Metrics */}
                    <div className="metric-grid">
                        <Card style={{ borderTop: '4px solid var(--primary-color)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Cattle</p>
                                    <h2 style={{ margin: '0.5rem 0 0', color: '#333' }}>{stats?.cattle?.total}</h2>
                                </div>
                                <ClipboardList size={24} color="var(--primary-color)" />
                            </div>
                        </Card>
                        <Card style={{ borderTop: '4px solid #4caf50' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Income (Month)</p>
                                    <div style={{ position: 'relative' }}>
                                        <h2 style={{
                                            margin: '0.5rem 0 0',
                                            color: '#4caf50',
                                            filter: ['Vet', 'Worker'].includes(user?.role) ? 'blur(10px)' : 'none'
                                        }}>
                                            {formatCurrency(stats?.finance?.monthIncome)}
                                        </h2>
                                        {['Vet', 'Worker'].includes(user?.role) && (
                                            <span style={{
                                                position: 'absolute',
                                                top: '50%',
                                                left: '0',
                                                right: '0',
                                                transform: 'translateY(-50%)',
                                                textAlign: 'center',
                                                fontSize: '0.8rem',
                                                color: '#999',
                                                fontWeight: 'bold',
                                                background: 'rgba(255,255,255,0.8)'
                                            }}>Hidden</span>
                                        )}
                                    </div>
                                </div>
                                <TrendingUp size={24} color="#4caf50" />
                            </div>
                        </Card>
                        <Card style={{ borderTop: '4px solid #c62828' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Expense (Month)</p>
                                    <div style={{ position: 'relative' }}>
                                        <h2 style={{
                                            margin: '0.5rem 0 0',
                                            color: '#c62828',
                                            filter: ['Vet', 'Worker'].includes(user?.role) ? 'blur(10px)' : 'none'
                                        }}>
                                            {formatCurrency(stats?.finance?.monthExpense)}
                                        </h2>
                                        {['Vet', 'Worker'].includes(user?.role) && (
                                            <span style={{
                                                position: 'absolute',
                                                top: '50%',
                                                left: '0',
                                                right: '0',
                                                transform: 'translateY(-50%)',
                                                textAlign: 'center',
                                                fontSize: '0.8rem',
                                                color: '#999',
                                                fontWeight: 'bold',
                                                background: 'rgba(255,255,255,0.8)'
                                            }}>Hidden</span>
                                        )}
                                    </div>
                                </div>
                                <TrendingDown size={24} color="#c62828" />
                            </div>
                        </Card>
                        <Card style={{ borderTop: '4px solid #ff9800' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Pending Tasks</p>
                                    <h2 style={{ margin: '0.5rem 0 0', color: '#ff9800' }}>{stats?.tasks?.pending}</h2>
                                </div>
                                <CheckSquare size={24} color="#ff9800" />
                            </div>
                        </Card>
                    </div>

                    {/* Middle Row: Charts & Alerts */}
                    <div className="dashboard-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <Card title="Milk Production Trend (Last 7 Days)">
                                <div style={{ height: '300px' }}>
                                    <Line
                                        data={milkChartData}
                                        options={{
                                            responsive: true,
                                            animation: reducedMotion ? false : { duration: 480 },
                                            maintainAspectRatio: false,
                                            plugins: { legend: { position: 'bottom' } }
                                        }}
                                    />
                                </div>
                            </Card>

                            <Card title="Monthly Expense Breakdown">
                                <div style={{ height: '200px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                                    {['Vet', 'Worker'].includes(user?.role) && (
                                        <div style={{
                                            position: 'absolute',
                                            top: 0, left: 0, right: 0, bottom: 0,
                                            zIndex: 10,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'rgba(255,255,255,0.6)',
                                            backdropFilter: 'blur(4px)',
                                            borderRadius: '8px',
                                            color: '#666',
                                            fontWeight: 'bold'
                                        }}>
                                            Restricted Access
                                        </div>
                                    )}
                                    <div style={{
                                        width: '100%',
                                        height: '100%',
                                        filter: ['Vet', 'Worker'].includes(user?.role) ? 'blur(10px)' : 'none'
                                    }}>
                                        {stats?.finance?.expenseBreakdown && stats.finance.expenseBreakdown.length > 0 ? (
                                            <Pie
                                                data={expenseChartData}
                                                options={{
                                                    responsive: true,
                                                    animation: reducedMotion ? false : { duration: 480 },
                                                    maintainAspectRatio: false,
                                                    plugins: {
                                                        legend: { position: 'right' },
                                                        tooltip: {
                                                            callbacks: {
                                                                label: function (context) {
                                                                    let label = context.label || '';
                                                                    if (label) {
                                                                        label += ': ';
                                                                    }
                                                                    if (context.parsed !== null) {
                                                                        label += formatCurrency(context.parsed);
                                                                    }
                                                                    return label;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }}
                                            />
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666' }}>
                                                No expense data this month
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <Card title="Vaccination Due (Upcoming 30 days)">
                                {stats?.health?.vaccinationAlerts?.length > 0 ? (
                                    <ul style={{ padding: 0, listStyle: 'none' }}>
                                        {stats.health.vaccinationAlerts.map(rec => (
                                            <li key={rec.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                                                <div>
                                                    <span style={{ fontWeight: 600 }}>{rec.Cattle?.tag_number || 'Unknown'}</span>
                                                    <span style={{ marginLeft: '0.5rem', color: '#666', fontSize: '0.9rem' }}>({rec.vaccine_name || 'Vaccine'})</span>
                                                </div>
                                                <span style={{
                                                    color: new Date(rec.next_due_date) < new Date() ? '#c62828' : '#f57c00',
                                                    fontWeight: 'bold',
                                                    fontSize: '0.9rem'
                                                }}>
                                                    {new Date(rec.next_due_date).toLocaleDateString()}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p style={{ color: '#666', fontStyle: 'italic' }}>No upcoming vaccinations.</p>
                                )}
                                <p
                                    style={{ color: 'var(--primary-color)', fontSize: '0.9rem', cursor: 'pointer', marginTop: '0.5rem', textAlign: 'right' }}
                                    onClick={() => navigate('/health')}
                                >
                                    View Health Records &rarr;
                                </p>
                            </Card>

                            <Card title="Low Stock Alerts">
                                {stats?.inventory?.lowStock?.length > 0 ? (
                                    <ul style={{ padding: 0, listStyle: 'none' }}>
                                        {stats.inventory.lowStock.map(item => (
                                            <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                                                <span>{item.item_name}</span>
                                                <span style={{ color: '#c62828', fontWeight: 'bold' }}>{item.quantity} {item.unit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p style={{ color: '#666', fontStyle: 'italic' }}>No inventory alerts.</p>
                                )}
                                <p
                                    style={{ color: 'var(--primary-color)', fontSize: '0.9rem', cursor: 'pointer', marginTop: '0.5rem', textAlign: 'right' }}
                                    onClick={() => navigate('/inventory')}
                                >
                                    View Inventory &rarr;
                                </p>
                            </Card>

                            <Card title="Quick Modules">
                                <div className="responsive-grid">
                                    {modules.map((mod, idx) => {
                                        const isAllowed = !mod.allowedRoles || (user && mod.allowedRoles.includes(user.role));
                                        return (
                                            <div
                                                key={idx}
                                                onClick={() => isAllowed ? navigate(mod.path) : null}
                                                style={{
                                                    padding: '0.75rem',
                                                    border: '1px solid #eee',
                                                    borderRadius: '8px',
                                                    textAlign: 'center',
                                                    cursor: isAllowed ? 'pointer' : 'not-allowed',
                                                    fontSize: '0.9rem',
                                                    opacity: isAllowed ? 1 : 0.5,
                                                    backgroundColor: isAllowed ? 'transparent' : '#f5f5f5',
                                                }}
                                                className={isAllowed ? "hover-card" : ""}
                                            >
                                                <div style={{ marginBottom: '0.25rem' }}>{mod.icon}</div>
                                                <strong style={{ color: isAllowed ? 'inherit' : '#999' }}>{mod.title}</strong>
                                            </div>
                                        );
                                    })}
                                </div>
                            </Card>
                        </div>
                    </div>
                </>
            )}
        </Layout>
    );
};

export default Dashboard;

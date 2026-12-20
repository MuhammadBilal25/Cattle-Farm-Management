import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import Card from '../components/common/Card';
import { generateFinanceReport } from '../utils/pdfGenerator';
import { Plus, Filter, DollarSign, TrendingUp, TrendingDown, Trash2, Download, Edit } from 'lucide-react';

const FinanceList = () => {
    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, netProfit: 0 });
    const [loading, setLoading] = useState(true);
    const [typeFilter, setTypeFilter] = useState('');

    // Default to current month/year for report
    const [reportMonth, setReportMonth] = useState(new Date().getMonth() + 1);
    const [reportYear, setReportYear] = useState(new Date().getFullYear());

    const navigate = useNavigate();
    const canDelete = hasRole(MANAGEMENT_ROLES);

    const fetchData = async () => {
        try {
            setLoading(true);
            const query = typeFilter ? `?type=${typeFilter}` : '';

            const [trxData, summaryData] = await Promise.all([
                api.get(`/api/finance${query}`),
                api.get('/api/finance/summary')
            ]);

            setTransactions(trxData);
            setSummary(summaryData);
        } catch (error) {
            console.error('Failed to fetch financial data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [typeFilter]);

    const handleDownloadReport = async () => {
        try {
            // calculated start and end date for the selected month
            const startDate = `${reportYear}-${String(reportMonth).padStart(2, '0')}-01`;
            const endDate = new Date(reportYear, reportMonth, 0).toISOString().split('T')[0]; // Last day of month

            const reportData = await api.get(`/api/finance?startDate=${startDate}&endDate=${endDate}`);

            // Calculate summary for this specific month report (or fetch if API supported filtered summary)
            const income = reportData.filter(t => t.type === 'Income').reduce((sum, t) => sum + Number(t.amount), 0);
            const expense = reportData.filter(t => t.type === 'Expense').reduce((sum, t) => sum + Number(t.amount), 0);
            const reportSummary = { totalIncome: income, totalExpense: expense, netProfit: income - expense };

            generateFinanceReport(reportData, reportMonth, reportYear, reportSummary);
        } catch (error) {
            alert('Failed to generate report. Please try again.');
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            try {
                await api.delete(`/api/finance/${id}`);
                setTransactions(transactions.filter(t => t.id !== id));
                // Refresh summary after delete
                const summaryData = await api.get('/api/finance/summary');
                setSummary(summaryData);
            } catch (error) {
                console.error('Failed to delete transaction', error);
            }
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    const columns = [
        { header: 'Date', accessor: 'date', render: (row) => new Date(row.date).toLocaleDateString() },
        {
            header: 'Type', accessor: 'type', render: (row) => (
                <span style={{
                    color: row.type === 'Income' ? '#2e7d32' : '#c62828',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                }}>
                    {row.type === 'Income' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {row.type}
                </span>
            )
        },
        { header: 'Category', accessor: 'category' },
        {
            header: 'Amount', accessor: 'amount', render: (row) => (
                <span style={{ fontWeight: 'bold' }}>{formatCurrency(row.amount)}</span>
            )
        },
        { header: 'Description', accessor: 'description', render: (row) => row.description || '-' }
    ];

    const renderActions = (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <Button
                variant="ghost"
                onClick={() => navigate(`/finance/edit/${row.id}`)}
                style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem', color: 'var(--primary-color)' }}
                title="Edit"
            >
                <Edit size={16} />
            </Button>
            {canDelete && (
                <Button
                    variant="ghost"
                    onClick={() => handleDelete(row.id)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem', color: '#c62828' }}
                >
                    <Trash2 size={16} />
                </Button>
            )}
        </div>
    );

    return (
        <Layout>
            <div className="list-heading">
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Financial Management</h1>
                <Button onClick={() => navigate('/finance/add')}>
                    <Plus size={18} /> Add Transaction
                </Button>
            </div>

            {/* Default Summary Cards (Overall) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <Card style={{ borderLeft: '4px solid #2e7d32' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Total Income</p>
                            <h2 style={{ margin: '0.5rem 0 0', color: '#2e7d32' }}>{formatCurrency(summary.totalIncome)}</h2>
                        </div>
                        <div style={{ backgroundColor: '#e8f5e9', padding: '0.75rem', borderRadius: '50%', color: '#2e7d32' }}>
                            <TrendingUp size={24} />
                        </div>
                    </div>
                </Card>
                <Card style={{ borderLeft: '4px solid #c62828' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Total Expense</p>
                            <h2 style={{ margin: '0.5rem 0 0', color: '#c62828' }}>{formatCurrency(summary.totalExpense)}</h2>
                        </div>
                        <div style={{ backgroundColor: '#ffebee', padding: '0.75rem', borderRadius: '50%', color: '#c62828' }}>
                            <TrendingDown size={24} />
                        </div>
                    </div>
                </Card>
                <Card style={{ borderLeft: `4px solid ${summary.netProfit >= 0 ? '#1976d2' : '#f57c00'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Net Profit</p>
                            <h2 style={{ margin: '0.5rem 0 0', color: summary.netProfit >= 0 ? '#1976d2' : '#f57c00' }}>{formatCurrency(summary.netProfit)}</h2>
                        </div>
                        <div style={{ backgroundColor: '#e3f2fd', padding: '0.75rem', borderRadius: '50%', color: '#1976d2' }}>
                            <DollarSign size={24} />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Filter and Download Section */}
            <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                        <Filter size={18} />
                        <strong>Filters:</strong>
                    </div>
                    <div style={{ minWidth: '180px' }}>
                        <Select
                            name="type"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            options={[
                                { value: '', label: 'All Types' },
                                { value: 'Income', label: 'Income' },
                                { value: 'Expense', label: 'Expense' }
                            ]}
                            style={{ marginBottom: 0 }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid #eee', paddingLeft: '1rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Monthly Report:</span>
                    <input
                        type="number"
                        min="1" max="12"
                        value={reportMonth}
                        onChange={(e) => setReportMonth(e.target.value)}
                        style={{ padding: '0.5rem', width: '60px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <input
                        type="number"
                        min="2020" max="2030"
                        value={reportYear}
                        onChange={(e) => setReportYear(e.target.value)}
                        style={{ padding: '0.5rem', width: '80px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <Button onClick={handleDownloadReport} variant="secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Download size={16} /> Download PDF
                    </Button>
                </div>
            </div>

            <Table
                columns={columns}
                data={transactions}
                actions={renderActions}
                isLoading={loading}
                emptyMessage="No transactions found. Track your farm's finances effectively!"
            />
        </Layout>
    );
};

export default FinanceList;

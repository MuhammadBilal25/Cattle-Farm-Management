import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { Plus, Filter, Edit2, Trash2 } from 'lucide-react';

const MilkList = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dateFilter, setDateFilter] = useState('');
    const navigate = useNavigate();
    const canDelete = hasRole(MANAGEMENT_ROLES);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const query = dateFilter ? `?date=${dateFilter}` : '';
            const data = await api.get(`/api/milk${query}`);
            const aggregated = aggregateRecords(data);
            setRecords(aggregated);
        } catch (error) {
            console.error('Failed to fetch milk records', error);
        } finally {
            setLoading(false);
        }
    };

    const aggregateRecords = (data) => {
        const groups = {};

        data.forEach(record => {
            const key = `${record.date}-${record.cattleId}`;
            if (!groups[key]) {
                groups[key] = {
                    id: key, // unique key for table
                    date: record.date,
                    cattleId: record.cattleId,
                    cattle: record.Cattle,
                    morning: null,
                    evening: null,
                    total: 0
                };
            }

            const session = record.session ? record.session.toLowerCase() : '';
            if (session === 'morning') {
                groups[key].morning = record;
            } else if (session === 'evening') {
                groups[key].evening = record;
            }

            groups[key].total += parseFloat(record.quantity_liters || 0);
        });

        // Convert back to array
        return Object.values(groups).sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    useEffect(() => {
        fetchRecords();
    }, [dateFilter]);

    const columns = [
        { header: 'Date', accessor: 'date', render: (row) => new Date(row.date).toLocaleDateString() },
        { header: 'Tag #', accessor: 'cattle', render: (row) => row.cattle ? row.cattle.tag_number : 'N/A' },
        { header: 'Breed', accessor: 'cattle', render: (row) => row.cattle ? row.cattle.breed : '-' },
        {
            header: 'Morning (L)',
            accessor: 'morning',
            render: (row) => row.morning ? <span style={{ color: '#F57F17', fontWeight: 500 }}>{row.morning.quantity_liters} L</span> : '-'
        },
        {
            header: 'Evening (L)',
            accessor: 'evening',
            render: (row) => row.evening ? <span style={{ color: '#0D47A1', fontWeight: 500 }}>{row.evening.quantity_liters} L</span> : '-'
        },
        {
            header: 'Total Daily (L)',
            accessor: 'total',
            render: (row) => <strong>{row.total.toFixed(2)} L</strong>
        }
    ];

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this milk record?')) return;
        try {
            await api.delete(`/api/milk/${id}`);
            fetchRecords(); // Refresh list
        } catch (error) {
            console.error('Failed to delete milk record', error);
            alert('Failed to delete record');
        }
    };

    const renderActions = (row) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end' }}>
            {row.morning && (
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: '0.75rem', color: '#666', width: '25px' }}>AM:</span>
                    <Button
                        variant="ghost"
                        onClick={() => navigate(`/milk/edit/${row.morning.id}`)}
                        style={{ padding: '0.15rem 0.4rem', fontSize: '0.8rem', color: '#F57F17' }}
                        title="Edit Morning Record"
                    >
                        <Edit2 size={16} />
                    </Button>
                    {canDelete && (
                        <Button
                            variant="ghost"
                            onClick={() => handleDelete(row.morning.id)}
                            style={{ padding: '0.15rem 0.4rem', fontSize: '0.8rem', color: '#c62828' }}
                            title="Delete Morning Record"
                        >
                            <Trash2 size={16} />
                        </Button>
                    )}
                </div>
            )}
            {row.evening && (
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: '0.75rem', color: '#666', width: '25px' }}>PM:</span>
                    <Button
                        variant="ghost"
                        onClick={() => navigate(`/milk/edit/${row.evening.id}`)}
                        style={{ padding: '0.15rem 0.4rem', fontSize: '0.8rem', color: '#0D47A1' }}
                        title="Edit Evening Record"
                    >
                        <Edit2 size={16} />
                    </Button>
                    {canDelete && (
                        <Button
                            variant="ghost"
                            onClick={() => handleDelete(row.evening.id)}
                            style={{ padding: '0.15rem 0.4rem', fontSize: '0.8rem', color: '#c62828' }}
                            title="Delete Evening Record"
                        >
                            <Trash2 size={16} />
                        </Button>
                    )}
                </div>
            )}
        </div>
    );

    return (
        <Layout>
            <div className="list-heading">
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Milk Production</h1>
                <Button onClick={() => navigate('/milk/add')}>
                    <Plus size={18} /> Log Production
                </Button>
            </div>

            <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                    <Filter size={18} />
                    <strong>Filter by Date:</strong>
                </div>
                <div style={{ minWidth: '200px' }}>
                    <Input
                        type="date"
                        name="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                {dateFilter && (
                    <Button variant="ghost" onClick={() => setDateFilter('')}>Clear</Button>
                )}
            </div>

            <Table
                columns={columns}
                data={records}
                actions={renderActions}
                isLoading={loading}
                emptyMessage="No milk records found. Start logging daily production!"
            />
        </Layout>
    );
};

export default MilkList;

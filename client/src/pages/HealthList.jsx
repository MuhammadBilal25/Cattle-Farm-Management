import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import { Plus, Filter, Trash2, Edit } from 'lucide-react';

const HealthList = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [typeFilter, setTypeFilter] = useState('');
    const navigate = useNavigate();
    const canDelete = hasRole(MANAGEMENT_ROLES);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const query = typeFilter ? `?type=${typeFilter}` : '';
            const data = await api.get(`/api/health${query}`);
            setRecords(data);
        } catch (error) {
            console.error('Failed to fetch health records', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, [typeFilter]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this health record?')) {
            try {
                await api.delete(`/api/health/${id}`);
                setRecords(records.filter(r => r.id !== id));
            } catch (error) {
                console.error('Failed to delete health record', error);
            }
        }
    };

    const columns = [
        { header: 'Date', accessor: 'date', render: (row) => new Date(row.date).toLocaleDateString() },
        { header: 'Tag #', accessor: 'Cattle', render: (row) => row.Cattle ? row.Cattle.tag_number : 'N/A' },
        {
            header: 'Type', accessor: 'type', render: (row) => (
                <span className={`badge badge-${row.type.toLowerCase().replace(' ', '-')}`}>
                    {row.type}
                </span>
            )
        },
        { header: 'Diagnosis/Vaccine', accessor: 'diagnosis', render: (row) => row.type === 'Vaccination' ? row.vaccine_name : row.diagnosis || '-' },
        {
            header: 'Status', accessor: 'status', render: (row) => row.type === 'Vaccination' ? (
                <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    backgroundColor: row.status === 'Completed' ? '#e8f5e9' : row.status === 'Due' ? '#ffebee' : '#fff3e0',
                    color: row.status === 'Completed' ? '#2e7d32' : row.status === 'Due' ? '#c62828' : '#e65100'
                }}>
                    {row.status || 'Pending'}
                </span>
            ) : '-'
        },
        { header: 'Next Due', accessor: 'next_due_date', render: (row) => row.next_due_date ? new Date(row.next_due_date).toLocaleDateString() : '-' }
    ];

    const renderActions = (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <Button
                variant="ghost"
                onClick={() => navigate(`/health/edit/${row.id}`)}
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
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Health Records</h1>
                <Button onClick={() => navigate('/health/add')}>
                    <Plus size={18} /> Add Record
                </Button>
            </div>

            <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                    <Filter size={18} />
                    <strong>Filter by Type:</strong>
                </div>
                <div style={{ minWidth: '200px' }}>
                    <Select
                        name="type"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        options={[
                            { value: '', label: 'All Records' },
                            { value: 'Vaccination', label: 'Vaccination' },
                            { value: 'Treatment', label: 'Treatment' },
                            { value: 'Checkup', label: 'Checkup' }
                        ]}
                        style={{ marginBottom: 0 }}
                    />
                </div>
            </div>

            <Table
                columns={columns}
                data={records}
                actions={renderActions}
                isLoading={loading}
                emptyMessage="No health records found. Keep your herd healthy by tracking vaccinations and treatments!"
            />
        </Layout>
    );
};

export default HealthList;

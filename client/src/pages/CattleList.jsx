import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Filter, Trash2, Edit } from 'lucide-react';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import MedicalHistoryModal from '../components/MedicalHistoryModal';

const CattleList = () => {
    const [cattle, setCattle] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        status: ''
    });
    const [selectedCattleForHistory, setSelectedCattleForHistory] = useState(null);
    const navigate = useNavigate();
    const canDelete = hasRole(MANAGEMENT_ROLES);

    const fetchCattle = async () => {
        try {
            setLoading(true);
            const query = new URLSearchParams();
            if (filters.category) query.append('category', filters.category);
            if (filters.status) query.append('status', filters.status);

            const response = await api.get(`/api/cattle?${query.toString()}`);
            setCattle(response);
        } catch (error) {
            console.error('Failed to fetch cattle', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCattle();
    }, [filters.category, filters.status]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this cattle record?')) return;
        try {
            await api.delete(`/api/cattle/${id}`);
            fetchCattle();
        } catch (error) {
            console.error('Failed to delete cattle', error);
            alert('Failed to delete cattle record');
        }
    };

    const columns = [
        { header: 'Tag #', accessor: 'tag_number' },
        { header: 'Breed', accessor: 'breed' },
        { header: 'Category', accessor: 'category' },
        { header: 'Gender', accessor: 'gender' },
        {
            header: 'Status',
            accessor: 'status',
            render: (row) => (
                <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    backgroundColor: row.status === 'Active' ? '#e8f5e9' : '#ffebee',
                    color: row.status === 'Active' ? '#2e7d32' : '#c62828'
                }}>
                    {row.status}
                </span>
            )
        }
    ];

    const renderActions = (row) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <Button
                variant="ghost"
                onClick={() => setSelectedCattleForHistory(row)}
                style={{
                    padding: '0.25rem 0.5rem',
                    fontSize: '0.9rem',
                    color: '#e91e63',
                    marginRight: '0.5rem'
                }}
                title="View Medical History"
            >
                <FileText size={16} />
            </Button>
            <Button
                variant="ghost"
                onClick={() => navigate(`/cattle/edit/${row.id}`)}
                style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem', marginRight: '0.5rem', color: 'var(--primary-color)' }}
                title="Edit"
            >
                <Edit size={16} />
            </Button>
            {canDelete && (
                <Button
                    variant="ghost"
                    onClick={() => handleDelete(row.id)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem', color: '#c62828' }}
                    title="Delete"
                >
                    <Trash2 size={16} />
                </Button>
            )}
        </div>
    );

    return (
        <Layout>
            <div className="list-heading">
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Cattle Management</h1>
                <Button onClick={() => navigate('/cattle/add')}>
                    <Plus size={18} /> Add New Cattle
                </Button>
            </div>

            <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                    <Filter size={18} />
                    <strong>Filters:</strong>
                </div>
                <div style={{ width: '200px' }}>
                    <Select
                        name="category"
                        value={filters.category}
                        onChange={handleFilterChange}
                        options={[
                            { value: '', label: 'All Categories' },
                            { value: 'Dairy', label: 'Dairy' },
                            { value: 'Beef', label: 'Beef' },
                            { value: 'Calf', label: 'Calf' },
                            { value: 'Bull', label: 'Bull' }
                        ]}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                <div style={{ width: '200px' }}>
                    <Select
                        name="status"
                        value={filters.status}
                        onChange={handleFilterChange}
                        options={[
                            { value: '', label: 'All Statuses' },
                            { value: 'Active', label: 'Active' },
                            { value: 'Sold', label: 'Sold' },
                            { value: 'Deceased', label: 'Deceased' }
                        ]}
                        style={{ marginBottom: 0 }}
                    />
                </div>
            </div>

            <Table
                columns={columns}
                data={cattle}
                actions={renderActions}
                isLoading={loading}
                emptyMessage="No cattle records found."
            />

            {selectedCattleForHistory && (
                <MedicalHistoryModal
                    cattle={selectedCattleForHistory}
                    onClose={() => setSelectedCattleForHistory(null)}
                />
            )}
        </Layout>
    );
};

export default CattleList;

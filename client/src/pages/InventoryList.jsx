import { hasRole, MANAGEMENT_ROLES, INVENTORY_EDIT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import { Plus, Filter, AlertTriangle, Trash2, Edit } from 'lucide-react';

const InventoryList = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categoryFilter, setCategoryFilter] = useState('');
    const navigate = useNavigate();
    const canManage = hasRole(MANAGEMENT_ROLES);
    const canEdit = hasRole(INVENTORY_EDIT_ROLES);

    const fetchInventory = async () => {
        try {
            setLoading(true);
            const query = categoryFilter ? `?category=${categoryFilter}` : '';
            const data = await api.get(`/api/inventory${query}`);
            setItems(data);
        } catch (error) {
            console.error('Failed to fetch inventory', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInventory();
    }, [categoryFilter]);
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await api.delete(`/api/inventory/${id}`);
                setItems(items.filter(i => i.id !== id));
            } catch (error) {
                console.error('Failed to delete item', error);
            }
        }
    };

    const columns = [
        {
            header: 'Item Name', accessor: 'item_name', render: (row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {row.item_name}
                    {row.quantity <= row.low_stock_threshold && (
                        <span title="Low Stock" style={{ color: '#ff9800' }}><AlertTriangle size={16} /></span>
                    )}
                </div>
            )
        },
        { header: 'Category', accessor: 'category' },
        {
            header: 'Quantity', accessor: 'quantity', render: (row) => (
                <span style={{
                    color: row.quantity <= row.low_stock_threshold ? '#c62828' : '#2e7d32',
                    fontWeight: 'bold'
                }}>
                    {row.quantity} {row.unit}
                </span>
            )
        },
        { header: 'Supplier', accessor: 'supplier_info', render: (row) => row.supplier_info || '-' }
    ];

    const renderActions = (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            {canEdit && (
                <Button
                    variant="ghost"
                    onClick={() => navigate(`/inventory/edit/${row.id}`)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.9rem', color: 'var(--primary-color)' }}
                    title="Edit"
                >
                    <Edit size={16} />
                </Button>
            )}
            {canManage && (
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
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Inventory & Feed</h1>
                {canManage && (
                    <Button onClick={() => navigate('/inventory/add')}>
                        <Plus size={18} /> Add Item
                    </Button>
                )}
            </div>

            <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                    <Filter size={18} />
                    <strong>Filter by Category:</strong>
                </div>
                <div style={{ minWidth: '200px' }}>
                    <Select
                        name="category"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        options={[
                            { value: '', label: 'All Categories' },
                            { value: 'Feed', label: 'Feed' },
                            { value: 'Medicine', label: 'Medicine' },
                            { value: 'Equipment', label: 'Equipment' },
                            { value: 'Supplies', label: 'Supplies' }
                        ]}
                        style={{ marginBottom: 0 }}
                    />
                </div>
            </div>

            <Table
                columns={columns}
                data={items}
                actions={renderActions}
                isLoading={loading}
                emptyMessage="Inventory is empty. Add your feed and supplies to track stock levels!"
            />
        </Layout>
    );
};

export default InventoryList;

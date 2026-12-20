import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

const InventoryForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const canManage = hasRole(MANAGEMENT_ROLES);
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        item_name: '',
        category: 'Feed',
        quantity: '',
        unit: 'kg',
        low_stock_threshold: '10',
        supplier_info: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            fetchItemDetails();
        }
    }, [id]);

    const fetchItemDetails = async () => {
        try {
            const data = await api.get(`/api/inventory/${id}`);
            setFormData({
                item_name: data.item_name,
                category: data.category,
                quantity: data.quantity,
                unit: data.unit,
                low_stock_threshold: data.low_stock_threshold,
                supplier_info: data.supplier_info || ''
            });
        } catch {
            setError('Failed to fetch item details');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isEditMode) {
                await api.put(`/api/inventory/${id}`, canManage ? formData : { quantity: formData.quantity });
            } else {
                await api.post('/api/inventory', formData);
            }
            navigate('/inventory');
        } catch (err) {
            setError(err.message || 'Failed to save item');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;
        try {
            await api.delete(`/api/inventory/${id}`);
            navigate('/inventory');
        } catch {
            alert('Failed to delete item');
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/inventory')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to List
                </Button>

                <Card title={isEditMode ? 'Edit Inventory Item' : 'Add New Item'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <Input
                            label="Item Name"
                            name="item_name"
                            value={formData.item_name}
                            disabled={!canManage}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Dairy Feed, Antibiotics"
                        />

                        <div className="responsive-grid">
                            <Select
                                label="Category"
                                name="category"
                                value={formData.category}
                                disabled={!canManage}
                                onChange={handleChange}
                                options={[
                                    { value: 'Feed', label: 'Feed' },
                                    { value: 'Medicine', label: 'Medicine' },
                                    { value: 'Equipment', label: 'Equipment' },
                                    { value: 'Supplies', label: 'Supplies' }
                                ]}
                            />
                            <Input
                                label="Unit"
                                name="unit"
                                value={formData.unit}
                                disabled={!canManage}
                                onChange={handleChange}
                                required
                                placeholder="e.g. kg, liters, doses"
                            />
                        </div>

                        <div className="responsive-grid">
                            <Input
                                type="number"
                                label="Current Quantity"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                                step="0.01"
                            />
                            <Input
                                type="number"
                                label="Low Stock Alert Level"
                                name="low_stock_threshold"
                                value={formData.low_stock_threshold}
                                disabled={!canManage}
                                onChange={handleChange}
                                required
                                step="0.01"
                            />
                        </div>

                        <Input
                            label="Supplier Info"
                            name="supplier_info"
                            value={formData.supplier_info}
                            disabled={!canManage}
                            onChange={handleChange}
                            placeholder="Optional: Supplier Name / Phone"
                        />

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                            <Button
                                type="submit"
                                isLoading={loading}
                                style={{ flex: 1 }}
                            >
                                <Save size={18} /> {isEditMode ? 'Update Item' : 'Save Item'}
                            </Button>

                            {isEditMode && canManage && (
                                <Button
                                    type="button"
                                    variant="danger"
                                    onClick={handleDelete}
                                >
                                    <Trash2 size={18} /> Delete
                                </Button>
                            )}
                        </div>
                    </form>
                </Card>
            </div>
        </Layout>
    );
};

export default InventoryForm;

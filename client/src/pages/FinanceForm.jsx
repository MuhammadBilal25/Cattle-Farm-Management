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

const FinanceForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const canDelete = hasRole(MANAGEMENT_ROLES);
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        type: 'Expense',
        category: 'Feed',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            fetchTransactionDetails();
        }
    }, [id]);

    const fetchTransactionDetails = async () => {
        try {
            const data = await api.get(`/api/finance/${id}`);
            setFormData({
                type: data.type,
                category: data.category,
                amount: data.amount,
                date: data.date ? data.date.split('T')[0] : '',
                description: data.description || ''
            });
        } catch {
            setError('Failed to fetch transaction details');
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
                await api.put(`/api/finance/${id}`, formData);
            } else {
                await api.post('/api/finance', formData);
            }
            navigate('/finance');
        } catch (err) {
            setError(err.message || 'Failed to save transaction');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this transaction?')) return;
        try {
            await api.delete(`/api/finance/${id}`);
            navigate('/finance');
        } catch {
            alert('Failed to delete transaction');
        }
    };

    const getCategories = () => {
        if (formData.type === 'Income') {
            return [
                { value: 'Milk Sales', label: 'Milk Sales' },
                { value: 'Cattle Sales', label: 'Cattle Sales' },
                { value: 'Other', label: 'Other' }
            ];
        } else {
            return [
                { value: 'Feed', label: 'Feed' },
                { value: 'Medicine', label: 'Medicine' },
                { value: 'Equipment', label: 'Equipment' },
                { value: 'Labor', label: 'Labor' },
                { value: 'Maintenance', label: 'Maintenance' },
                { value: 'Other', label: 'Other' }
            ];
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/finance')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to List
                </Button>

                <Card title={isEditMode ? 'Edit Transaction' : 'Record Transaction'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="responsive-grid">
                            <Select
                                label="Type"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                options={[
                                    { value: 'Income', label: 'Income' },
                                    { value: 'Expense', label: 'Expense' }
                                ]}
                            />
                            <Select
                                label="Category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                options={getCategories()}
                            />
                        </div>

                        <div className="responsive-grid">
                            <Input
                                type="number"
                                label="Amount"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                                placeholder="0.00"
                                step="0.01"
                            />
                            <Input
                                type="date"
                                label="Date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Input
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Optional: Memo or details"
                        />

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                            <Button
                                type="submit"
                                isLoading={loading}
                                style={{ flex: 1 }}
                            >
                                <Save size={18} /> {isEditMode ? 'Update Transaction' : 'Save Transaction'}
                            </Button>

                            {isEditMode && canDelete && (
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

export default FinanceForm;

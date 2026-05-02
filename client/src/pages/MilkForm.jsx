import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

const MilkForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        cattleId: '',
        date: new Date().toISOString().split('T')[0],
        session: 'Morning',
        quantity_liters: '',
        fat_content: ''
    });
    const [cattleList, setCattleList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCattle();
        if (isEditMode) {
            fetchRecordDetails();
        }
    }, [id]);

    const fetchCattle = async () => {
        try {
            // Filter only Dairy cows ideally, but generic fetch is fine for now
            const data = await api.get('/api/cattle');
            const dairyCows = data.filter(c => c.category === 'Dairy' || c.gender === 'Female');
            setCattleList(dairyCows.map(c => ({ value: c.id, label: `${c.tag_number} - ${c.breed}` })));
        } catch (err) {
            console.error('Failed to fetch cattle list');
        }
    };

    const fetchRecordDetails = async () => {
        try {
            setFetching(true);
            const data = await api.get(`/api/milk/${id}`);
            setFormData({
                cattleId: data.cattleId,
                date: data.date ? data.date.split('T')[0] : '',
                session: data.session,
                quantity_liters: data.quantity_liters,
                fat_content: data.fat_content || ''
            });
        } catch (err) {
            setError('Failed to fetch record details');
        } finally {
            setFetching(false);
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
                await api.put(`/api/milk/${id}`, formData);
            } else {
                await api.post('/api/milk', formData);
            }
            navigate('/milk');
        } catch (err) {
            setError(err.message || 'Failed to save record');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;
        try {
            await api.delete(`/api/milk/${id}`);
            navigate('/milk');
        } catch (err) {
            alert('Failed to delete record');
        }
    };

    if (fetching) {
        return <Layout><div>Loading record details...</div></Layout>;
    }

    return (
        <Layout>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/milk')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to List
                </Button>

                <Card title={isEditMode ? 'Edit Milk Record' : 'Log Milk Production'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <Select
                            label="Select Cow"
                            name="cattleId"
                            value={formData.cattleId}
                            onChange={handleChange}
                            options={[{ value: '', label: 'Select Cow' }, ...cattleList]}
                            required
                            disabled={isEditMode}
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <Input
                                type="date"
                                label="Date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                disabled={isEditMode}
                            />
                            <Select
                                label="Session"
                                name="session"
                                value={formData.session}
                                onChange={handleChange}
                                options={[
                                    { value: 'Morning', label: 'Morning' },
                                    { value: 'Evening', label: 'Evening' }
                                ]}
                                disabled={isEditMode}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <Input
                                type="number"
                                label="Quantity (Liters)"
                                name="quantity_liters"
                                value={formData.quantity_liters}
                                onChange={handleChange}
                                required
                                placeholder="0.00"
                                step="0.01"
                            />
                            <Input
                                type="number"
                                label="Fat Content (%)"
                                name="fat_content"
                                value={formData.fat_content}
                                onChange={handleChange}
                                placeholder="Optional"
                                step="0.01"
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                            <Button
                                type="submit"
                                isLoading={loading}
                                style={{ flex: 1 }}
                            >
                                <Save size={18} /> {isEditMode ? 'Update Record' : 'Save Record'}
                            </Button>

                            {isEditMode && (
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

export default MilkForm;

import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

const CattleForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        tag_number: '',
        breed: '',
        dob: '',
        gender: 'Female',
        weight: '',
        category: 'Dairy',
        status: 'Active',
        photo_url: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            fetchCattleDetails();
        }
    }, [id]);

    const fetchCattleDetails = async () => {
        try {
            const data = await api.get(`/api/cattle/${id}`);
            setFormData({
                tag_number: data.tag_number,
                breed: data.breed,
                dob: data.dob,
                gender: data.gender,
                weight: data.weight || '',
                category: data.category,
                status: data.status,
                photo_url: data.photo_url || ''
            });
        } catch (err) {
            setError('Failed to fetch cattle details');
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
            const payload = {
                ...formData,
                weight: formData.weight === '' || formData.weight === null ? null : formData.weight
            };

            if (isEditMode) {
                await api.put(`/api/cattle/${id}`, payload);
            } else {
                await api.post('/api/cattle', payload);
            }
            navigate('/cattle');
        } catch (err) {
            setError(err.message || 'Failed to save cattle record');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this record? This cannot be undone.')) return;
        try {
            await api.delete(`/api/cattle/${id}`);
            navigate('/cattle');
        } catch (err) {
            alert('Failed to delete record');
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/cattle')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to List
                </Button>

                <Card title={isEditMode ? 'Edit Cattle Record' : 'Register New Cattle'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <Input
                                label="Tag Number"
                                name="tag_number"
                                value={formData.tag_number}
                                onChange={handleChange}
                                required
                                placeholder="E.g., 101"
                            />
                            <Input
                                label="Breed"
                                name="breed"
                                value={formData.breed}
                                onChange={handleChange}
                                required
                                placeholder="E.g., Holstein"
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <Input
                                type="date"
                                label="Date of Birth"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                required
                            />
                            <Select
                                label="Gender"
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                options={[
                                    { value: 'Female', label: 'Female' },
                                    { value: 'Male', label: 'Male' }
                                ]}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <Select
                                label="Category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                options={[
                                    { value: 'Dairy', label: 'Dairy' },
                                    { value: 'Beef', label: 'Beef' },
                                    { value: 'Calf', label: 'Calf' },
                                    { value: 'Bull', label: 'Bull' }
                                ]}
                            />
                            <Select
                                label="Status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                options={[
                                    { value: 'Active', label: 'Active' },
                                    { value: 'Sold', label: 'Sold' },
                                    { value: 'Deceased', label: 'Deceased' }
                                ]}
                            />
                        </div>

                        <Input
                            type="number"
                            label="Weight (kg)"
                            name="weight"
                            value={formData.weight}
                            onChange={handleChange}
                            placeholder="Optional"
                        />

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

export default CattleForm;

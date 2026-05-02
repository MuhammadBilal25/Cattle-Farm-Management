import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

const HealthForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        cattleId: '',
        type: 'Vaccination',
        date: new Date().toISOString().split('T')[0],
        diagnosis: '',
        treatment: '',
        vaccine_name: '',
        next_due_date: '',
        notes: '',
        status: 'Pending'
    });
    const [cattleList, setCattleList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCattle();
        if (isEditMode) {
            fetchRecordDetails();
        }
    }, [id]);

    const fetchCattle = async () => {
        try {
            const data = await api.get('/api/cattle');
            setCattleList(data.map(c => ({ value: c.id, label: `${c.tag_number} - ${c.breed}` })));
        } catch (err) {
            console.error('Failed to fetch cattle list');
        }
    };

    const fetchRecordDetails = async () => {
        try {
            const data = await api.get(`/api/health/${id}`);
            setFormData({
                cattleId: data.cattleId,
                type: data.type,
                date: data.date ? data.date.split('T')[0] : '',
                diagnosis: data.diagnosis || '',
                treatment: data.treatment || '',
                vaccine_name: data.vaccine_name || '',
                next_due_date: data.next_due_date ? data.next_due_date.split('T')[0] : '',
                notes: data.notes || '',
                status: data.status || 'Pending'
            });
        } catch (err) {
            setError('Failed to fetch record details');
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
                await api.put(`/api/health/${id}`, formData);
            } else {
                await api.post('/api/health', formData);
            }
            navigate('/health');
        } catch (err) {
            setError(err.message || 'Failed to save health record');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;
        try {
            await api.delete(`/api/health/${id}`);
            navigate('/health');
        } catch (err) {
            alert('Failed to delete record');
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/health')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to List
                </Button>

                <Card title={isEditMode ? 'Edit Health Record' : 'Log New Health Record'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <Select
                                label="Select Cattle"
                                name="cattleId"
                                value={formData.cattleId}
                                onChange={handleChange}
                                options={[{ value: '', label: 'Select Cow' }, ...cattleList]}
                                required
                                disabled={isEditMode} // Prevent changing cattle on edit for simplicity
                            />
                            <Select
                                label="Record Type"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                options={[
                                    { value: 'Vaccination', label: 'Vaccination' },
                                    { value: 'Treatment', label: 'Treatment' },
                                    { value: 'Checkup', label: 'Checkup' }
                                ]}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <Input
                                type="date"
                                label="Date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                type="date"
                                label="Next Due Date"
                                name="next_due_date"
                                value={formData.next_due_date}
                                onChange={handleChange}
                            />
                        </div>

                        {formData.type === 'Vaccination' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                <Input
                                    label="Vaccine Name"
                                    name="vaccine_name"
                                    value={formData.vaccine_name}
                                    onChange={handleChange}
                                    required
                                    placeholder="E.g., FMD Vaccine"
                                />
                                <Select
                                    label="Status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    options={[
                                        { value: 'Pending', label: 'Pending' },
                                        { value: 'Completed', label: 'Completed' },
                                        { value: 'Due', label: 'Due' },
                                        { value: 'Missed', label: 'Missed' }
                                    ]}
                                />
                            </div>
                        )}

                        {formData.type === 'Treatment' && (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <Input
                                    label="Diagnosis"
                                    name="diagnosis"
                                    value={formData.diagnosis}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Treatment Given"
                                    name="treatment"
                                    value={formData.treatment}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}

                        <Input
                            label="Notes / Observations"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Additional details..."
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

export default HealthForm;

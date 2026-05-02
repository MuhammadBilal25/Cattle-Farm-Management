import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { MapPin, Phone, Mail, FileText, Save, Edit, Home } from 'lucide-react';

const FarmDetails = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [farm, setFarm] = useState({
        name: '',
        location: '',
        description: '',
        contact_number: '',
        email: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchFarmDetails();
    }, []);

    const fetchFarmDetails = async () => {
        try {
            setLoading(true);
            const data = await api.get('/api/farm');
            if (data) {
                setFarm({
                    name: data.name || '',
                    location: data.location || '',
                    description: data.description || '',
                    contact_number: data.contact_number || '',
                    email: data.email || ''
                });
            }
        } catch (error) {
            console.error('Failed to fetch farm details', error);
            setMessage({ type: 'error', text: 'Failed to load farm details.' });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFarm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            await api.put('/api/farm', farm);
            setMessage({ type: 'success', text: 'Farm details updated successfully!' });
            setIsEditing(false); // Switch back to view mode
        } catch (error) {
            console.error('Failed to update farm details', error);
            setMessage({ type: 'error', text: 'Failed to update farm details.' });
        } finally {
            setSaving(false);
        }
    };

    return (
        <Layout>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Farm Details</h1>
                <p style={{ color: '#666' }}>View and update your farm's information.</p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Card title={isEditing ? "Edit Farm Information" : "Farm Profile"}>
                    {message.text && (
                        <div style={{
                            padding: '1rem',
                            borderRadius: '8px',
                            marginBottom: '1.5rem',
                            backgroundColor: message.type === 'error' ? '#ffebee' : '#e8f5e9',
                            color: message.type === 'error' ? '#c62828' : '#2e7d32',
                            border: `1px solid ${message.type === 'error' ? '#ef9a9a' : '#a5d6a7'}`
                        }}>
                            {message.text}
                        </div>
                    )}

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading details...</div>
                    ) : !isEditing ? (
                        // VIEW MODE
                        <div>
                            <div style={{ padding: '2rem', textAlign: 'center', borderBottom: '1px solid #eee', marginBottom: '2rem' }}>
                                <div style={{
                                    width: '100px',
                                    height: '100px',
                                    backgroundColor: '#e8f5e9',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1.5rem auto',
                                    color: '#2e7d32'
                                }}>
                                    <Home size={48} />
                                </div>
                                <h2 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{farm.name || 'Your Farm Name'}</h2>
                                <p style={{ color: '#666', margin: 0 }}>{farm.location || 'Location not set'}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                                <div>
                                    <h4 style={{ color: '#666', marginBottom: '1rem', borderBottom: '2px solid #e8f5e9', paddingBottom: '0.5rem' }}>Contact Information</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <Phone size={20} color="var(--primary-color)" />
                                        <span>{farm.contact_number || 'No contact number'}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <Mail size={20} color="var(--primary-color)" />
                                        <span>{farm.email || 'No email address'}</span>
                                    </div>
                                </div>

                                <div>
                                    <h4 style={{ color: '#666', marginBottom: '1rem', borderBottom: '2px solid #e8f5e9', paddingBottom: '0.5rem' }}>About Farm</h4>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <FileText size={20} color="var(--primary-color)" style={{ flexShrink: 0 }} />
                                        <p style={{ margin: 0, lineHeight: '1.6' }}>{farm.description || 'No description available.'}</p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                                {(JSON.parse(localStorage.getItem('user'))?.role?.toLowerCase() === 'admin') && (
                                    <Button onClick={() => setIsEditing(true)}>
                                        <Edit size={18} /> Edit Profile
                                    </Button>
                                )}
                            </div>
                        </div>
                    ) : (
                        // EDIT MODE
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <Input
                                    label="Farm Name"
                                    name="name"
                                    value={farm.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Sunny Day Cattle Farm"
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                                        Location
                                    </label>
                                    <div className="input-group">
                                        <MapPin className="input-icon" size={20} />
                                        <input
                                            type="text"
                                            name="location"
                                            value={farm.location}
                                            onChange={handleChange}
                                            className="input-field with-icon"
                                            placeholder="Farm Address"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                                        Contact Number
                                    </label>
                                    <div className="input-group">
                                        <Phone className="input-icon" size={20} />
                                        <input
                                            type="text"
                                            name="contact_number"
                                            value={farm.contact_number}
                                            onChange={handleChange}
                                            className="input-field with-icon"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                                    Email Address
                                </label>
                                <div className="input-group">
                                    <Mail className="input-icon" size={20} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={farm.email}
                                        onChange={handleChange}
                                        className="input-field with-icon"
                                        placeholder="farm@example.com"
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>
                                    Description
                                </label>
                                <div className="input-group">
                                    <FileText className="input-icon" size={20} style={{ top: '1.5rem' }} />
                                    <textarea
                                        name="description"
                                        value={farm.description}
                                        onChange={handleChange}
                                        className="input-field with-icon"
                                        rows="4"
                                        placeholder="Describe your farm..."
                                        style={{ resize: 'vertical', minHeight: '100px' }}
                                    ></textarea>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <Button type="button" variant="secondary" onClick={() => setIsEditing(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" isLoading={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Save size={18} /> Save Changes
                                </Button>
                            </div>
                        </form>
                    )}
                </Card>
            </div >
        </Layout >
    );
};

export default FarmDetails;

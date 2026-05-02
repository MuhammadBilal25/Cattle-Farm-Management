import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, Plus, Users, X } from 'lucide-react';
import Layout from '../components/Layout';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';

const StaffList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Worker',
    });
    const [formError, setFormError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await api.get('/api/users');
            setUsers(data);
        } catch (err) {
            console.error('Failed to fetch users', err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            password: '', // Password empty on edit unless changing
            role: user.role,
        });
        setShowForm(true);
        setFormError('');
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) return;
        try {
            await api.delete(`/api/users/${user.id}`);
            fetchUsers();
        } catch (err) {
            console.error('Failed to delete user', err);
            alert('Failed to delete user');
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Re-use loading state for form submission UI if desired, or separate state
        setFormError('');

        try {
            if (editingUser) {
                await api.put(`/api/users/${editingUser.id}`, formData);
            } else {
                await api.post('/api/users', formData);
            }
            setShowForm(false);
            setEditingUser(null);
            setFormData({ name: '', email: '', password: '', role: 'Worker' });
            fetchUsers();
        } catch (err) {
            setFormError(err.message || 'Failed to save user');
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Email', accessor: 'email' },
        {
            header: 'Role',
            accessor: 'role',
            render: (row) => (
                <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    backgroundColor: row.role === 'Admin' ? '#e3f2fd' :
                        row.role === 'Vet' ? '#f3e5f5' : '#f5f5f5',
                    color: row.role === 'Admin' ? '#1565c0' :
                        row.role === 'Vet' ? '#7b1fa2' : '#616161'
                }}>
                    {row.role}
                </span>
            )
        }
    ];

    const renderActions = (row) => (
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <Button
                variant="ghost"
                onClick={() => handleEdit(row)}
                style={{ padding: '0.25rem', color: 'var(--primary-color)' }}
                title="Edit"
            >
                <Edit size={16} />
            </Button>
            <Button
                variant="ghost"
                onClick={() => handleDelete(row)}
                style={{ padding: '0.25rem', color: '#c62828' }}
                title="Delete"
            >
                <Trash2 size={16} />
            </Button>
        </div>
    );

    return (
        <Layout>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Staff Management</h1>
                <Button onClick={() => {
                    setEditingUser(null);
                    setFormData({ name: '', email: '', password: '', role: 'Worker' });
                    setShowForm(true);
                    setFormError('');
                }}>
                    <Plus size={18} /> Add New Staff
                </Button>
            </div>

            {showForm && (
                <div style={{ marginBottom: '2rem' }}>
                    <Card title={editingUser ? 'Edit Staff Member' : 'Add New Staff Member'}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3rem', marginBottom: '1rem' }}>
                            <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
                                <X size={24} />
                            </button>
                        </div>

                        {formError && <div style={{ color: '#c62828', marginBottom: '1rem', textAlign: 'center' }}>{formError}</div>}

                        <form onSubmit={handleFormSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                <Input
                                    label="Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                                <Input
                                    label={editingUser ? "Password (leave blank to keep)" : "Password"}
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required={!editingUser}
                                />
                                <Select
                                    label="Role"
                                    name="role"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    options={[
                                        { value: 'Worker', label: 'Worker' },
                                        { value: 'Vet', label: 'Veterinary Doctor' },
                                        { value: 'Manager', label: 'Manager' },
                                        { value: 'Accountant', label: 'Accountant' },
                                        { value: 'Admin', label: 'Admin' }
                                    ]}
                                />
                            </div>
                            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                                <Button type="submit" isLoading={loading} style={{ flex: 1 }}>
                                    {editingUser ? 'Update Staff Member' : 'Add Staff Member'}
                                </Button>
                                <Button type="button" variant="secondary" onClick={() => setShowForm(false)} style={{ flex: 1 }}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}

            <Table
                columns={columns}
                data={users}
                actions={renderActions}
                isLoading={loading && !showForm}
                emptyMessage="No staff members found."
            />
        </Layout>
    );
};

export default StaffList;

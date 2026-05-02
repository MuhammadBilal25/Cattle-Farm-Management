import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { Edit, Trash2, X } from 'lucide-react';
import Button from '../components/common/Button';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Worker',
    });
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await api.get('/api/users');
            setUsers(data);
        } catch (err) {
            console.error('Failed to fetch users', err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            if (editingId) {
                await api.put(`/api/users/${editingId}`, formData);
                setMessage('User updated successfully!');
            } else {
                await api.post('/api/users', formData);
                setMessage('User created successfully!');
            }
            setFormData({ name: '', email: '', password: '', role: 'Worker' });
            setEditingId(null);
            fetchUsers();
        } catch (err) {
            setMessage(err.message || (editingId ? 'Failed to update user' : 'Failed to create user'));
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (user) => {
        setFormData({
            name: user.name,
            email: user.email,
            password: '', // Password empty on edit unless changing
            role: user.role,
        });
        setEditingId(user.id);
        setMessage('');
    };

    const handleCancel = () => {
        setFormData({ name: '', email: '', password: '', role: 'Worker' });
        setEditingId(null);
        setMessage('');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await api.delete(`/api/users/${id}`);
            fetchUsers();
        } catch (err) {
            console.error('Failed to delete user', err);
            setMessage('Failed to delete user');
        }
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <h2>Manage Farm Staff</h2>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3>{editingId ? 'Edit User' : 'Add New User'}</h3>
                    {editingId && (
                        <button onClick={handleCancel} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                            <X size={20} />
                        </button>
                    )}
                </div>
                {message && <p style={{ color: message.includes('success') ? 'green' : 'red', marginBottom: '1rem' }}>{message}</p>}
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="input-field"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="input-field"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder={editingId ? "Password (leave blank to keep)" : "Password"}
                        className="input-field"
                        value={formData.password}
                        onChange={handleChange}
                        required={!editingId}
                    />
                    <select
                        name="role"
                        className="input-field"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="Worker">Worker</option>
                        <option value="Vet">Veterinary Doctor</option>
                        <option value="Manager">Manager</option>
                        <option value="Accountant">Accountant</option>
                        <option value="Admin">Admin</option>
                    </select>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? (editingId ? 'Updating...' : 'Creating...') : (editingId ? 'Update User' : 'Add User')}
                    </button>
                </form>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1rem' }}>Staff List</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '0.5rem' }}>Name</th>
                                <th style={{ padding: '0.5rem' }}>Email</th>
                                <th style={{ padding: '0.5rem' }}>Role</th>
                                <th style={{ padding: '0.5rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '0.5rem' }}>{user.name}</td>
                                    <td style={{ padding: '0.5rem' }}>{user.email}</td>
                                    <td style={{ padding: '0.5rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '4px',
                                            fontSize: '0.85rem',
                                            backgroundColor: user.role === 'Admin' ? '#e3f2fd' :
                                                user.role === 'Vet' ? '#f3e5f5' : '#f5f5f5',
                                            color: user.role === 'Admin' ? '#1565c0' :
                                                user.role === 'Vet' ? '#7b1fa2' : '#616161'
                                        }}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.5rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                onClick={() => handleEdit(user)}
                                                style={{ padding: '0.25rem', border: '1px solid #ddd', borderRadius: '4px', background: 'white', cursor: 'pointer' }}
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                style={{ padding: '0.25rem', border: '1px solid #ddd', borderRadius: '4px', background: 'white', cursor: 'pointer', color: 'red' }}
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;

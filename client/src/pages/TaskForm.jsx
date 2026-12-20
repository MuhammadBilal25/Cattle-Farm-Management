import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { ArrowLeft, Save, Trash2, CheckSquare } from 'lucide-react';

const TaskForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const canManage = hasRole(MANAGEMENT_ROLES);
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        description: '',
        assigned_to: '',
        due_date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        priority: 'Medium'
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [loadedTaskId, setLoadedTaskId] = useState(null);
    const taskReady = !isEditMode || loadedTaskId === id;

    useEffect(() => {
        let active = true;

        if (canManage) {
            api.get('/api/users')
                .then((data) => {
                    if (active) setUsers(data.map(u => ({ value: u.id, label: `${u.name} (${u.role})` })));
                })
                .catch((err) => {
                    if (active) setError(err.message || 'Failed to load staff for assignment');
                });
        }

        if (id) {
            api.get(`/api/tasks/${id}`)
                .then((data) => {
                    if (!active) return;
                    setFormData({
                        description: data.description,
                        assigned_to: data.assignedToId || '',
                        due_date: data.due_date ? data.due_date.split('T')[0] : '',
                        status: data.status,
                        priority: data.priority
                    });
                    setLoadedTaskId(id);
                })
                .catch((err) => {
                    if (active) setError(err.message || 'Failed to fetch task details');
                });
        }

        return () => { active = false; };
    }, [id, canManage]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!taskReady) return;
        setLoading(true);
        setError('');

        try {
            if (isEditMode) {
                await api.put(`/api/tasks/${id}`, canManage ? formData : { status: formData.status });
            } else {
                await api.post('/api/tasks', formData);
            }
            navigate('/tasks');
        } catch (err) {
            setError(err.message || 'Failed to save task');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await api.delete(`/api/tasks/${id}`);
            navigate('/tasks');
        } catch {
            alert('Failed to delete task');
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/tasks')}
                    style={{ marginBottom: '1rem', paddingLeft: 0 }}
                >
                    <ArrowLeft size={18} /> Back to Board
                </Button>

                <Card title={isEditMode ? 'Edit Task' : 'Assign New Task'}>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <Input
                            label="Task Description"
                            name="description"
                            value={formData.description}
                            disabled={!taskReady || !canManage}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Vaccinate Herd A"
                        />

                        <div className="responsive-grid">
                            {canManage && (
                                <Select
                                    label="Assign To"
                                    name="assigned_to"
                                    value={formData.assigned_to}
                                    disabled={!taskReady}
                                    onChange={handleChange}
                                    options={[{ value: '', label: 'Unassigned' }, ...users]}
                                />
                            )}
                            <Input
                                type="date"
                                label="Due Date"
                                name="due_date"
                                value={formData.due_date}
                                disabled={!taskReady || !canManage}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="responsive-grid">
                            <Select
                                label="Priority"
                                name="priority"
                                value={formData.priority}
                                disabled={!taskReady || !canManage}
                                onChange={handleChange}
                                options={[
                                    { value: 'High', label: 'High' },
                                    { value: 'Medium', label: 'Medium' },
                                    { value: 'Low', label: 'Low' }
                                ]}
                            />
                            <Select
                                label="Status"
                                name="status"
                                value={formData.status}
                                disabled={!taskReady}
                                onChange={handleChange}
                                options={[
                                    { value: 'Pending', label: 'Pending' },
                                    { value: 'In Progress', label: 'In Progress' },
                                    { value: 'Completed', label: 'Completed' }
                                ]}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                            <Button
                                type="submit"
                                isLoading={loading}
                                disabled={!taskReady}
                                style={{ flex: 1 }}
                            >
                                <Save size={18} /> {isEditMode ? 'Update Task' : 'Create Task'}
                            </Button>

                            {isEditMode && taskReady && canManage && (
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

export default TaskForm;

import { hasRole, MANAGEMENT_ROLES } from '../utils/roles';
import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Plus, CheckCircle, Clock, AlertCircle, Trash2 } from 'lucide-react';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const canManage = hasRole(MANAGEMENT_ROLES);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await api.get('/api/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleDelete = async (e, id) => {
        e.stopPropagation(); // Prevent card click
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/api/tasks/${id}`);
                setTasks(tasks.filter(t => t.id !== id));
            } catch (error) {
                console.error('Failed to delete task', error);
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return '#2e7d32'; // Green
            case 'In Progress': return '#1976d2'; // Blue
            case 'Pending': return '#f57c00'; // Orange
            default: return '#666';
        }
    };

    const getPriorityBadge = (priority) => {
        const colors = {
            High: '#c62828',
            Medium: '#f57c00',
            Low: '#2e7d32'
        };
        return (
            <span style={{
                backgroundColor: colors[priority] || '#666',
                color: 'white',
                padding: '0.1rem 0.5rem',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 'bold'
            }}>
                {priority}
            </span>
        );
    };

    return (
        <Layout>
            <div className="list-heading">
                <h1 style={{ fontSize: '1.8rem', color: '#333' }}>Task Board</h1>
                {canManage && (
                    <Button onClick={() => navigate('/tasks/add')}>
                        <Plus size={18} /> Assign Task
                    </Button>
                )}
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading tasks...</div>
            ) : tasks.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #eee' }}>
                    <p style={{ color: '#666', marginBottom: '1rem' }}>{canManage ? 'No tasks found. Assign work to your team!' : 'No tasks are assigned to you.'}</p>
                    {canManage && (
                        <Button onClick={() => navigate('/tasks/add')}>Create First Task</Button>
                    )}
                </div>
            ) : (
                <div className="task-board">
                    {tasks.map(task => (
                        <div key={task.id} className="card task-tile" style={{
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #eee',
                            padding: '1.5rem',
                            borderLeft: `5px solid ${getStatusColor(task.status)}`,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                            cursor: 'pointer'
                        }} onClick={() => navigate(`/tasks/edit/${task.id}`)}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>{task.description}</h3>
                                {getPriorityBadge(task.priority)}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#555' }}>
                                <Clock size={16} />
                                <span style={{ fontSize: '0.9rem' }}>Due: {new Date(task.due_date).toLocaleDateString()}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#555' }}>
                                <CheckCircle size={16} />
                                <span style={{ fontSize: '0.9rem', fontWeight: 500, color: getStatusColor(task.status) }}>
                                    {task.status}
                                </span>
                            </div>

                            <div style={{ paddingTop: '1rem', borderTop: '1px solid #eee', fontSize: '0.9rem', color: '#888', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Assigned to: <strong>{task.Assignee ? task.Assignee.name : 'Unassigned'}</strong></span>
                                {canManage && (
                                    <Button
                                        variant="ghost"
                                        onClick={(e) => handleDelete(e, task.id)}
                                        style={{ padding: '0.25rem', color: '#c62828', height: 'auto' }}
                                        title="Delete Task"
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Layout>
    );
};

export default TaskList;

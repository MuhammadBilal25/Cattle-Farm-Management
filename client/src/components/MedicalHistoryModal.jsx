import React, { useState, useEffect } from 'react';
import { X, Calendar, Activity, Syringe, HeartPulse } from 'lucide-react';
import { api } from '../utils/api';

const MedicalHistoryModal = ({ cattle, onClose }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!cattle) return;
            try {
                setLoading(true);
                const data = await api.get(`/api/health/cattle/${cattle.id}`);
                setHistory(data);
            } catch (error) {
                console.error("Failed to fetch medical history", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [cattle]);

    if (!cattle) return null;

    const getIcon = (type) => {
        switch (type) {
            case 'Vaccination': return <Syringe size={18} color="#e91e63" />;
            case 'Treatment': return <HeartPulse size={18} color="#f44336" />;
            case 'Checkup': return <Activity size={18} color="#2196f3" />;
            default: return <Activity size={18} color="#666" />;
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed': return { bg: '#e8f5e9', color: '#2e7d32' };
            case 'Due': return { bg: '#fff3e0', color: '#e65100' };
            case 'Missed': return { bg: '#ffebee', color: '#c62828' };
            default: return { bg: '#f5f5f5', color: '#666' };
        }
    };

    return (
        <div className="modal-backdrop" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '2rem'
        }}>
            <div className="modal-panel" style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                width: '100%',
                maxWidth: '600px',
                maxHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
            }}>
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#333' }}>Medical History</h2>
                        <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                            Tag #{cattle.tag_number} ({cattle.breed})
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#666',
                            padding: '0.5rem',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <div style={{
                    padding: '1.5rem',
                    overflowY: 'auto',
                    flex: 1
                }}>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading history...</div>
                    ) : history.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#888', fontStyle: 'italic' }}>
                            No medical records found for this animal.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {history.map((record) => {
                                const statusStyle = getStatusStyle(record.status || 'Pending');
                                return (
                                    <div key={record.id} style={{
                                        border: '1px solid #eee',
                                        borderRadius: '8px',
                                        padding: '1rem',
                                        backgroundColor: '#f9fafb'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {getIcon(record.type)}
                                                <span style={{ fontWeight: '600', color: '#333' }}>{record.type}</span>
                                            </div>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '12px',
                                                backgroundColor: statusStyle.bg,
                                                color: statusStyle.color,
                                                fontWeight: 'bold'
                                            }}>
                                                {record.status || 'Pending'}
                                            </span>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#555', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                                            <Calendar size={15} />
                                            <span>
                                                {record.status === 'Completed' ? 'Completed Date: ' : 'Date: '}
                                                <strong>{new Date(record.date).toLocaleDateString()}</strong>
                                            </span>
                                        </div>

                                        {record.diagnosis && (
                                            <div style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                                <strong>Diagnosis:</strong> {record.diagnosis}
                                            </div>
                                        )}

                                        {record.treatment && (
                                            <div style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                                <strong>Treatment:</strong> {record.treatment}
                                            </div>
                                        )}

                                        {record.vaccine_name && (
                                            <div style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                                <strong>Vaccine:</strong> {record.vaccine_name}
                                            </div>
                                        )}

                                        {record.next_due_date && (
                                            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#e91e63' }}>
                                                Next Due: {new Date(record.next_due_date).toLocaleDateString()}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MedicalHistoryModal;

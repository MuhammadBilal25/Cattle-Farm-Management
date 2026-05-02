import React, { useState } from 'react';
import { api } from '../utils/api';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Card from '../components/common/Card';

import logo from '../assets/logo2.png';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await api.post('/api/auth/login', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Login failed');
        }
    };

    return (
        <div className="auth-container" style={{ position: 'relative' }}>
            <Link to="/" style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                color: '#666',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: '500'
            }}>
                &larr; Back to Home
            </Link>
            <div className="auth-box">
                <Card>
                    <div style={{ textAlign: 'center', marginBottom: '0' }}>
                        <img src={logo} alt="Farm Logo" style={{ maxWidth: '250px', height: 'auto' }} />
                    </div>
                    <h2 style={{ textAlign: 'center', marginTop: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Farm Login</h2>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1rem' }}>
                            <div className="input-group">
                                <Mail className="input-icon" />
                                <input
                                    type="email"
                                    className="input-field with-icon"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="Email Address"
                                />
                            </div>
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div className="input-group">
                                <Lock className="input-icon" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="input-field with-icon with-icon-end"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="Password"
                                />
                                <button
                                    type="button"
                                    className="input-icon-end"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                            Login
                        </button>
                        <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                            Don't have an account? <Link to="/register" style={{ color: 'var(--primary-color)' }}>Register</Link>
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Login;

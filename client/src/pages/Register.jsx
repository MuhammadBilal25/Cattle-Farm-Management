import React, { useState } from 'react';
import { api } from '../utils/api';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Home, Eye, EyeOff } from 'lucide-react';
import Card from '../components/common/Card';

import logo from '../assets/logo2.png';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        farmName: '',
        role: 'Admin', // Default to Admin (Owner) for public registration
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Client-side validation
        if (!formData.email.endsWith('@gmail.com')) {
            setError('Email must be a valid @gmail.com address');
            return;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
        if (!passwordRegex.test(formData.password)) {
            setError('Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character');
            return;
        }

        try {
            await api.post('/api/auth/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed');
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
                    <h2 style={{ textAlign: 'center', marginTop: '-1rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>Register Farm Owner</h2>
                    {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1rem' }}>
                            <div className="input-group">
                                <User className="input-icon" />
                                <input
                                    type="text"
                                    name="name"
                                    className="input-field with-icon"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Full Name"
                                />
                            </div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <div className="input-group">
                                <Home className="input-icon" />
                                <input
                                    type="text"
                                    name="farmName"
                                    className="input-field with-icon"
                                    value={formData.farmName}
                                    onChange={handleChange}
                                    required
                                    placeholder="Farm Name (e.g. Green Valley Farm)"
                                />
                            </div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <div className="input-group">
                                <Mail className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    className="input-field with-icon"
                                    value={formData.email}
                                    onChange={handleChange}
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
                                    name="password"
                                    className="input-field with-icon with-icon-end"
                                    value={formData.password}
                                    onChange={handleChange}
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
                            Register
                        </button>
                        <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                            Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)' }}>Login</Link>
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Register;

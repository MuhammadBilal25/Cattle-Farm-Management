import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Footer from '../components/common/Footer';
import logo from '../assets/logo2.png'; // Assuming logo2 is the main one used
import { ArrowRight, LogIn, UserPlus, FileText } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleGetStarted = () => {
        if (token) {
            navigate('/dashboard');
        } else {
            navigate('/register');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#f8fafc',
            fontFamily: "'Inter', sans-serif"
        }}>
            {/* Navbar / Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem 2rem',
                backgroundColor: 'white',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={logo} alt="Cattle Farm Logo" style={{ height: '40px', width: 'auto' }} />
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b' }}>Cattle Corner</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Button variant="ghost" onClick={() => navigate('/login')} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <LogIn size={18} /> Login
                    </Button>
                    <Button onClick={() => navigate('/register')} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <UserPlus size={18} /> Sign Up
                    </Button>
                </div>
            </header>

            {/* Hero Section */}
            <main style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 2rem',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #e0f2f1 0%, #e8eaf6 100%)' // Subtle gradient
            }}>
                <div style={{
                    marginBottom: '2rem',
                    animation: 'fadeInUp 0.8s ease-out'
                }}>
                    <img
                        src={logo}
                        alt="Farm Logo"
                        style={{
                            height: '180px',
                            marginBottom: '2rem',
                            filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))'
                        }}
                    />
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        color: '#0f172a',
                        marginBottom: '1rem',
                        lineHeight: 1.2
                    }}>
                        Modern Cattle Corner <br />
                        <span style={{ color: '#2e7d32' }}>Management System</span>
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: '#64748b',
                        maxWidth: '600px',
                        margin: '0 auto 3rem'
                    }}>
                        Streamline your farm operations with our comprehensive platform.
                        Track health, production, inventory, and finances all in one place.
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                        <Button
                            onClick={handleGetStarted}
                            className="hero-btn-primary"
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.1rem',
                                borderRadius: '50px',
                                boxShadow: '0 10px 25px -5px rgba(46, 125, 50, 0.4)'
                            }}
                        >
                            Get Started <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => navigate('/login')}
                            className="hero-btn-secondary"
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.1rem',
                                borderRadius: '50px',
                                background: 'white',
                                border: '1px solid #e2e8f0'
                            }}
                        >
                            Log In
                        </Button>
                    </div>
                </div>

                {/* Features Grid (Optional Visual Flair) */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1000px',
                    width: '100%',
                    marginTop: '4rem'
                }}>
                    {[
                        { title: 'Animal Tracking', icon: '🐄', desc: 'Detailed records for every cattle.' },
                        { title: 'Health Records', icon: '🩺', desc: 'Vaccinations and treatments log.' },
                        { title: 'Milk Production', icon: '🥛', desc: 'Daily yield tracking & analytics.' },
                        { title: 'Financial Reports', icon: '📊', desc: 'Income, expenses, and PDF reports.' }
                    ].map((feature, idx) => (
                        <div key={idx} className="feature-card" style={{
                            padding: '1.5rem',
                            backgroundColor: 'white',
                            border: '2px solid #e2e8f0', // Added border
                            borderRadius: '16px',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                            textAlign: 'center', // Centered content
                            transition: 'all 0.3s ease',
                            cursor: 'default',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{feature.icon}</div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#334155' }}>{feature.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* Footer */}
            <Footer />

            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .feature-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
                    border-color: #2e7d32 !important; /* Green border on hover */
                }
                .hero-btn-primary:hover {
                    transform: scale(1.05);
                    box-shadow: 0 15px 30px -5px rgba(46, 125, 50, 0.6) !important;
                }
                .hero-btn-secondary:hover {
                    transform: scale(1.05);
                    border-color: #2e7d32 !important;
                    color: #2e7d32 !important;
                    box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.1) !important;
                }
            `}</style>
        </div>
    );
};

export default LandingPage;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Button from '../components/common/Button';
import { ArrowLeft, Briefcase, MapPin, Clock } from 'lucide-react';
import logo from '../assets/logo2.png';

const Careers = () => {
    const navigate = useNavigate();

    const positions = [
        {
            title: "Senior Farm Manager",
            location: "On-site",
            type: "Full-time",
            department: "Operations",
            description: "We are looking for an experienced Farm Manager to oversee daily operations and ensure optimal herd health."
        },
        {
            title: "Veterinary Technician",
            location: "On-site",
            type: "Full-time",
            department: "Medical",
            description: "Join our medical team to provide top-notch care for our cattle. Experience with large animals required."
        },
        {
            title: "Software Engineer",
            location: "Remote",
            type: "Contract",
            department: "Technology",
            description: "Help us build the future of farm management software. React and Node.js experience preferred."
        }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#f8fafc',
            fontFamily: "'Inter', sans-serif"
        }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem 2rem',
                backgroundColor: 'white',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    <img src={logo} alt="Cattle Farm Logo" style={{ height: '40px', width: 'auto' }} />
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b' }}>CattleFarm</span>
                </div>
                <Button variant="ghost" onClick={() => navigate('/')} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <ArrowLeft size={18} /> Back to Home
                </Button>
            </header>

            <main style={{ flex: 1, padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>Join Our Team</h1>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
                        We are passionate about modernizing agriculture. If you are too, we'd love to hear from you.
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {positions.map((job, index) => (
                        <div key={index} style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            transition: 'all 0.2s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                                e.currentTarget.style.borderColor = 'var(--primary-color)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.borderColor = '#e2e8f0';
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.5rem' }}>{job.title}</h3>
                                    <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Briefcase size={16} /> {job.department}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <MapPin size={16} /> {job.location}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Clock size={16} /> {job.type}
                                        </div>
                                    </div>
                                    <p style={{ color: '#475569', lineHeight: '1.6' }}>{job.description}</p>
                                </div>
                                <Button variant="secondary" style={{ whiteSpace: 'nowrap' }}>Apply Now</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Careers;

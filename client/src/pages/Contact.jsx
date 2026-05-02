import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Button from '../components/common/Button';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo2.png';

const Contact = () => {
    const navigate = useNavigate();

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
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '3rem', textAlign: 'center' }}>Contact Us</h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                    {/* Contact Info */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1e293b', marginBottom: '1.5rem' }}>Get in Touch</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                <Mail size={24} color="var(--primary-color)" />
                                <span>support@cattlefarm.com</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                <Phone size={24} color="var(--primary-color)" />
                                <span>+923106443878</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                <MapPin size={24} color="var(--primary-color)" />
                                <span>Rahmat Arcade E-11/1 ,Islamabad, PAKISTAN</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Name</label>
                                <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Email</label>
                                <input type="email" placeholder="your@email.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Message</label>
                                <textarea rows="4" placeholder="How can we help?" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }}></textarea>
                            </div>
                            <Button style={{ width: '100%' }}>Send Message</Button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Contact;

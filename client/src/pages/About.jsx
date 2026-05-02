import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import Footer from '../components/common/Footer';
import Button from '../components/common/Button';
import { ArrowLeft } from 'lucide-react';
import logo from '../assets/logo2.png';

const About = () => {
    const navigate = useNavigate(); // Hook for navigation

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

            <main style={{ flex: 1, padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '2rem' }}>About Us</h1>
                <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                    Welcome to the Cattle Farm Management System, a comprehensive solution designed to empower modern farmers.
                    Our mission is to simplify the complexities of farm management, allowing you to focus on what matters most: the health and productivity of your livestock.
                </p>
                <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                    Founded in 2025, we recognized the need for a unified platform that integrates cattle tracking, health records, milk production analytics, and financial management.
                    Our team consists of agricultural experts and software engineers dedicated to bringing technology to the field.
                </p>
                <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.8' }}>
                    Whether you are a small family farm or a large-scale operation, our tools are tailored to scale with your needs.
                    Join us in revolutionizing the future of farming.
                </p>
            </main>

            <Footer />
        </div>
    );
};

export default About;

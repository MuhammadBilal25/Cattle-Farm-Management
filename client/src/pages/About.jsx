import React from 'react';
import Footer from '../components/common/Footer';
import PublicHeader from '../components/PublicHeader';
import Button from '../components/common/Button';

const About = () => {

    return (
        <div className="public-page">
            <PublicHeader />

            <main className="enter-view" style={{ flex: 1, padding: 'clamp(2rem, 6vw, 4rem) 1rem', maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ marginBottom: '2rem' }}>About Us</h1>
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

import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo2.png';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'white',
            padding: '4rem 2rem 2rem',
            borderTop: '1px solid #e2e8f0',
            marginTop: 'auto'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem',
                marginBottom: '3rem'
            }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <img src={logo} alt="Logo" style={{ height: '30px' }} />
                        <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b' }}>CattleFarm</span>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        Empowering farmers with modern tools to manage cattle, health, and production efficiently.
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>Product</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#64748b', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li><Link to="/features" style={{ color: 'inherit', textDecoration: 'none' }}>Features</Link></li>
                        <li><Link to="/pricing" style={{ color: 'inherit', textDecoration: 'none' }}>Pricing</Link></li>
                        <li><Link to="/testimonials" style={{ color: 'inherit', textDecoration: 'none' }}>Testimonials</Link></li>
                        <li><Link to="/faq" style={{ color: 'inherit', textDecoration: 'none' }}>FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>Company</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#64748b', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</Link></li>
                        <li><Link to="/careers" style={{ color: 'inherit', textDecoration: 'none' }}>Careers</Link></li>
                        <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</Link></li>
                        <li><Link to="/blog" style={{ color: 'inherit', textDecoration: 'none' }}>Blog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>Legal</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#64748b', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li><Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link></li>
                        <li><Link to="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</Link></li>
                        <li><Link to="/cookie" style={{ color: 'inherit', textDecoration: 'none' }}>Cookie Policy</Link></li>
                    </ul>
                </div>
            </div>

            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                paddingTop: '2rem',
                borderTop: '1px solid #f1f5f9',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                color: '#94a3b8',
                fontSize: '0.875rem'
            }}>
                <p>© {new Date().getFullYear()} Cattle Farm Management System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

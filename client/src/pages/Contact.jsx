import React from 'react';
import Footer from '../components/common/Footer';
import PublicHeader from '../components/PublicHeader';
import Button from '../components/common/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { supportEmail, supportEmailLink } from '../utils/supportEmail';

const Contact = () => {

    const openMessage = (event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const body = `Name: ${fields.get('name')}\r\nEmail: ${fields.get('email')}\r\n\r\n${fields.get('message')}`;
        window.location.href = supportEmailLink('CattleFarm support request', body);
    };

    return (
        <div className="public-page">
            <PublicHeader />

            <main className="enter-view" style={{ flex: 1, padding: 'clamp(2rem, 6vw, 4rem) 1rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <h1 style={{ marginBottom: '3rem', textAlign: 'center' }}>Contact Us</h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(1.5rem, 5vw, 4rem)' }}>
                    {/* Contact Info */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1e293b', marginBottom: '1.5rem' }}>Get in Touch</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#475569' }}>
                                <Mail size={24} color="var(--primary-color)" />
                                <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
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
                    <div className="card" style={{ padding: 'clamp(1rem, 4vw, 2rem)' }}>
                        <form onSubmit={openMessage}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label htmlFor="contact-name" style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Name</label>
                                <input id="contact-name" name="name" type="text" required placeholder="Your Name" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Email</label>
                                <input id="contact-email" name="email" type="email" required placeholder="your@email.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label htmlFor="contact-message" style={{ display: 'block', marginBottom: '0.5rem', color: '#1e293b', fontWeight: '500' }}>Message</label>
                                <textarea id="contact-message" name="message" rows="4" required placeholder="How can we help?" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }} />
                            </div>
                            <Button type="submit" style={{ width: '100%' }}>Open email draft</Button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Contact;

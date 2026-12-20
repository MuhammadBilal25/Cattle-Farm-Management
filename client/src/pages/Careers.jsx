import React from 'react';
import Footer from '../components/common/Footer';
import PublicHeader from '../components/PublicHeader';
import { Briefcase, MapPin, Clock } from 'lucide-react';
import { supportEmailLink } from '../utils/supportEmail';

const Careers = () => {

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
        <div className="public-page">
            <PublicHeader />

            <main className="enter-view" style={{ flex: 1, padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ marginBottom: '1rem' }}>Join Our Team</h1>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
                        We are passionate about modernizing agriculture. If you are too, we'd love to hear from you.
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {positions.map(job => (
                        <div key={job.title} className="job-card" style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            transition: 'all 0.2s',
                        }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.5rem' }}>{job.title}</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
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
                                <a href={supportEmailLink(`Job application: ${job.title}`, 'Please introduce yourself and attach your résumé.')} className="site-button site-button-outline">
                                    Apply by email
                                </a>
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

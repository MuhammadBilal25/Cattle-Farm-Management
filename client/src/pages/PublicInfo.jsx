import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/common/Footer';
import PublicHeader from '../components/PublicHeader';

export default function PublicInfo({ title, sections, link }) {
    return (
        <div className="public-page">
            <PublicHeader />
            <main className="public-route-content enter-view">
                <h1 style={{ margin: '1.5rem 0' }}>{title}</h1>
                {sections.map(([heading, text]) => (
                    <section key={heading} style={{ marginBottom: '1.5rem' }}>
                        <h2>{heading}</h2>
                        <p>{text}</p>
                    </section>
                ))}
                <Link to={link.to}>{link.label}</Link>
            </main>
            <Footer />
        </div>
    );
}

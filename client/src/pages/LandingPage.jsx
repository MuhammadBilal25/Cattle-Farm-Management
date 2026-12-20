import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, ClipboardList, Droplet, Wallet } from 'lucide-react';
import Footer from '../components/common/Footer';
import PublicHeader from '../components/PublicHeader';
import pasture from '../assets/pasture.webp';

const features = [
    { title: 'Herd records', description: 'Track every animal by tag, breed and status.', icon: ClipboardList },
    { title: 'Herd health', description: 'Keep vaccinations, checkups and treatments in view.', icon: Activity },
    { title: 'Milk production', description: 'Log morning and evening yields by animal.', icon: Droplet },
    { title: 'Farm finances', description: 'Manage income and expenses and export reports.', icon: Wallet }
];

export default function LandingPage() {
    const signedIn = Boolean(localStorage.getItem('token'));
    const start = signedIn ? '/dashboard' : '/register';
    const startLabel = signedIn ? 'Open dashboard' : 'Get started';

    return (
        <div className="landing">
            <PublicHeader />
            <main>
                <section className="landing-hero">
                    <div className="hero-copy enter-view">
                        <h1>Manage your herd.<br /><em>Run your farm.</em></h1>
                        <p>Keep cattle records, herd health, milk production, and farm finances together in one workspace.</p>
                        <div className="hero-actions">
                            <Link to={start} className="site-button site-button-primary">{startLabel}<ArrowRight size={18} /></Link>
                            <Link to="/features" className="site-button site-button-outline">Explore features</Link>
                        </div>
                    </div>
                    <figure className="hero-image enter-view">
                        <img src={pasture} alt="A brown and white cow standing in a green pasture at sunset" width="1536" height="1024" fetchPriority="high" />
                    </figure>
                </section>
                <section className="landing-features" aria-labelledby="landing-features-title">
                    <h2 id="landing-features-title">Tools for the working farm</h2>
                    <div className="feature-grid">
                        {features.map(({ title, description, icon: Icon }) => (
                            <Link to="/features" className="feature-tile" key={title}>
                                <span className="feature-icon">{React.createElement(Icon, { size: 23, 'aria-hidden': true })}</span><ArrowRight className="feature-arrow" size={17} />
                                <h3>{title}</h3><p>{description}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

export default function PublicHeader() {
    const signedIn = Boolean(localStorage.getItem('token'));
    const start = signedIn ? '/dashboard' : '/register';

    return (
        <header className="landing-header">
            <div className="landing-header-inner">
                <Link to="/" className="site-brand"><span className="brand-mark"><Leaf size={21} /></span>Cattle Corner</Link>
                <nav aria-label="Main navigation" className="landing-nav">
                    <Link to="/features">Features</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
                <div className="landing-actions">
                    {!signedIn && <Link to="/login" className="landing-login">Log in</Link>}
                    <Link to={start} className="site-button site-button-primary">{signedIn ? 'Dashboard' : 'Sign up'} <ArrowRight size={15} /></Link>
                </div>
            </div>
        </header>
    );
}

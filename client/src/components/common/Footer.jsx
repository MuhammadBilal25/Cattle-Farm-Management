import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const groups = [
    { title: 'Product', links: [['/features', 'Features'], ['/pricing', 'Pricing'], ['/testimonials', 'Testimonials'], ['/faq', 'FAQ']] },
    { title: 'Company', links: [['/about', 'About Us'], ['/careers', 'Careers'], ['/contact', 'Contact'], ['/blog', 'Blog']] },
    { title: 'Legal', links: [['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Service'], ['/cookie', 'Cookie Policy']] }
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-grid">
                    <div>
                        <Link to="/" className="site-brand"><span className="brand-mark"><Leaf size={20} /></span>Cattle Corner</Link>
                    </div>
                    {groups.map(({ title, links }) => (
                        <div key={title}>
                            <h2>{title}</h2>
                            <ul>{links.map(([path, label]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
                        </div>
                    ))}
                </div>
                <div className="footer-copy">© {new Date().getFullYear()} Cattle Corner</div>
            </div>
        </footer>
    );
}

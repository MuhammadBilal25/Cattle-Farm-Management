import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Activity, ArrowLeftToLine, ArrowRightToLine, CheckSquare, ClipboardList, DollarSign, Droplet, Home, Info, Leaf, LogOut, Menu, Package, Users, X } from 'lucide-react';
import { FINANCE_ROLES, MANAGEMENT_ROLES } from '../utils/roles';

const navigation = [
    { label: 'Dashboard', path: '/dashboard', icon: Home },
    { label: 'Cattle', path: '/cattle', icon: ClipboardList, roles: ['Admin', 'Manager', 'Vet'] },
    { label: 'Health', path: '/health', icon: Activity, roles: ['Admin', 'Manager', 'Vet'] },
    { label: 'Milk', path: '/milk', icon: Droplet, roles: ['Admin', 'Manager', 'Worker'] },
    { label: 'Inventory', path: '/inventory', icon: Package },
    { label: 'Finance', path: '/finance', icon: DollarSign, roles: FINANCE_ROLES },
    { label: 'Tasks', path: '/tasks', icon: CheckSquare },
    { label: 'Staff', path: '/staff', icon: Users, roles: MANAGEMENT_ROLES },
    { label: 'Farm Details', path: '/farm-details', icon: Info }
];

export default function Layout({ children }) {
    const [compact, setCompact] = useState(() => localStorage.getItem('sidebar-compact') === 'true');
    const [drawer, setDrawer] = useState(false);
    const drawerRef = useRef(null);
    const menuButton = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const page = navigation.find(({ path }) => location.pathname === path || location.pathname.startsWith(path + '/'));
    const initials = user?.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase() || 'CC';

    useEffect(() => {
        const dialog = drawerRef.current;
        if (drawer && !dialog.open) dialog.showModal();
        if (!drawer && dialog.open) dialog.close();
    }, [drawer]);

    useEffect(() => {
        const desktop = matchMedia('(min-width: 761px)');
        const closeOnDesktop = (event) => {
            if (event.matches) setDrawer(false);
        };
        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);

    const toggleCompact = () => {
        localStorage.setItem('sidebar-compact', String(!compact));
        setCompact(!compact);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const renderNavigation = (mobile) => (
        <>
            <div className="workspace-side-head">
                <Link to="/dashboard" className="workspace-brand" aria-label="Cattle Corner dashboard" onClick={() => setDrawer(false)}>
                    <span className="brand-mark"><Leaf size={21} /></span>
                    <span className="workspace-brand-label">Cattle Corner</span>
                </Link>
                {mobile && <button type="button" className="icon-control" aria-label="Close navigation" onClick={() => setDrawer(false)}><X size={21} /></button>}
            </div>
            <nav className="workspace-nav" aria-label="Farm navigation">
                {navigation.filter(item => !item.roles || item.roles.includes(user?.role)).map(({ label, path, icon: Icon }) => (
                    <NavLink key={path} title={label} to={path} className="workspace-link" onClick={() => setDrawer(false)}>
                        {React.createElement(Icon, { size: 19, strokeWidth: 1.8, 'aria-hidden': true })}<span>{label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="workspace-side-foot">
                {!mobile && <button type="button" className="workspace-link" onClick={toggleCompact} title={compact ? 'Expand sidebar' : 'Collapse sidebar'}>
                    {compact ? <ArrowRightToLine size={19} /> : <ArrowLeftToLine size={19} />}<span>{compact ? 'Expand sidebar' : 'Collapse sidebar'}</span>
                </button>}
                <button type="button" className="workspace-link" onClick={logout} title="Logout"><LogOut size={19} /><span>Logout</span></button>
            </div>
        </>
    );

    return (
        <div className={compact ? 'workspace workspace-compact' : 'workspace'}>
            <a href="#workspace-content" className="skip-link">Skip to content</a>
            <aside className="workspace-sidebar">{renderNavigation(false)}</aside>
            <dialog ref={drawerRef} id="workspace-mobile-menu" className="workspace-drawer" onClose={() => {
                setDrawer(false);
                menuButton.current?.focus();
            }}>
                {renderNavigation(true)}
            </dialog>
            <div className="workspace-body">
                <header className="workspace-topbar">
                    <button ref={menuButton} type="button" className="icon-control mobile-menu" aria-label="Open navigation" aria-expanded={drawer} aria-controls="workspace-mobile-menu" onClick={() => setDrawer(true)}><Menu size={22} /></button>
                    <div className="workspace-trail"><span>Workspace</span><span aria-hidden="true">/</span><strong>{page?.label || 'Dashboard'}</strong></div>
                    <div className="workspace-account">
                        <span className="workspace-avatar" aria-hidden="true">{initials}</span>
                        <div><strong>{user?.name || 'Farm account'}</strong><small>{user?.role}</small></div>
                    </div>
                </header>
                <main id="workspace-content" key={location.pathname} className="workspace-content enter-view" tabIndex={-1}>{children}</main>
            </div>
        </div>
    );
}

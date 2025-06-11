import { Link, useLocation } from 'react-router-dom';

export default function NavBarLoggedIn() {
    const location = useLocation();

    const navItems = [
        { label: 'Marketplace', path: '/login' },
        { label: 'Discussions', path: '/register' },
        { label: 'Profile', path: '/register' },
    ];

    const showHighlight = location.pathname !== '/'; // Don't show rhombus on homepage

    return (
        <div className="NavBar">
            <div className="NavBarContent">
                <div className="NavLogo">
                    <Link to="/">HiveBazaar</Link>
                </div>
                <div className="NavButtons">
                    {navItems.map(({ label, path }) => (
                        <div
                            key={label}
                            className={`NavButtonWrapper ${
                                showHighlight && location.pathname === path ? 'active' : ''
                            }`}
                        >
                            <Link to={path} className="NavButton">{label}</Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../services/apiServices.js';

export default function NavBar() {
    const location = useLocation();
    const navigate = useNavigate();



    const navItems = [
        { label: 'Marketplace', path: '/' },
        { label: 'Discussions', path: '/' },
        { label: 'Profile', path: '/minis/sell' },
        { label: 'Logout', path: '/logout' },
    ];

    const showHighlight = location.pathname !== '/';

    return (
        <div className="NavBar">
            <div className="NavBarContent">
                <div className="NavLogo">
                    <Link to="/">HiveBazaar</Link>
                </div>
                <div className="NavButtons">
                    {navItems.map(({ label, path, action }) => (
                        <div
                            key={label}
                            className={`NavButtonWrapper ${
                                showHighlight && location.pathname === path ? 'active' : ''
                            }`}
                        >
                            {action ? (
                                <button className="NavButton" onClick={() => action()}>{label}</button>
                            ) : (
                                <Link to={path} className="NavButton">{label}</Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
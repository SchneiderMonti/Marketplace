import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from './UserContext.jsx';
import { logout } from '../services/apiServices';

export default function NavBar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser, clearUser } = useUser();

    const handleLogout = async () => {
        await logout();
        clearUser();
        navigate('/');
    };

    const pathname = location.pathname;
    const isLoggedIn = !!currentUser;

    // Build dynamic navItems array based on user state
    let navItems = [];

    if (pathname === '/login' || pathname === '/register') {
        navItems = []; // no buttons
    } else if (!isLoggedIn) {
        navItems = [
            { label: 'Marketplace', path: '/minis' },
            { label: 'Discussions', path: '/' },
            { label: 'Login', path: '/login' }
        ];
    } else if (isLoggedIn) {
        navItems = [
            { label: 'Marketplace', path: '/minis' },
            { label: 'Discussions', path: '/' },
            { label: 'Profile', path: '/profile' }
        ];
    }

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
                                pathname === path ? 'active' : ''
                            }`}
                        >
                            <Link to={path} className="NavButton">{label}</Link>
                        </div>
                    ))}

                    {/* Special Logout button when logged in */}
                    {isLoggedIn && pathname !== '/login' && pathname !== '/register' && (
                        <div className="NavButtonWrapper">
                            <button className="NavButton" onClick={handleLogout}>Logout</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
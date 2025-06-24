import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import profile from "../assets/icons/profile.svg"

export default function NavBar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Navigation items shown in the main navbar
    const navItems = [
        { label: 'Marketplace', path: '/' },
        // { label: 'Discussions', path: '/Form' }
        // I created it like this since i wanted to add a Form which i didn't have enough time for at the end!
    ];

    // Profile dropdown options
    const profileItems = [
        { label: 'My Profile', path: '/minis/sell' },
        { label: 'Logout', path: '/logout' }
    ];

    // Toggle dropdown visibility
    const toggleDropdown = () => {
        setIsDropdownOpen(prev => !prev);
    };

    // Close the dropdown when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        // Attach the click event listener to the document
        document.addEventListener('click', handleClickOutside);
        return () => {
            // Clean up on component unmount
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    return (
        <div className="NavBar">
            <div className="NavBarContent">
                <div className="NavLogo">
                    <Link to="/">HiveBazaar</Link>
                </div>

                <div className="NavButtons">
                    {navItems.map(({ label, path }) => {
                        const isActive =
                            (path === '/' && (location.pathname === '/' || location.pathname.startsWith('/minis/game')))
                            || location.pathname === path;

                        return (
                            <div
                                key={label}
                                className={`NavButtonWrapper ${isActive ? 'active' : ''}`}
                            >
                                <Link to={path} className="NavButton">{label}</Link>
                            </div>
                        );
                    })}

                    {/* Dropdown Profile */}
                    <div className={`ProfileButtonWrapper ${profileItems.some(item => item.path === location.pathname) ? 'active' : ''}`} ref={dropdownRef}>
                        <button className="NavButton" onClick={toggleDropdown}>
                            <div>
                                <img className="profileIcon" src={profile} alt="Profile Icon" />
                            </div>
                        </button>


                    </div>
                </div>

            </div>
            {isDropdownOpen && (
                <div className="DropdownMenu">
                    {profileItems.map(({ label, path }) => (
                        <Link key={label} to={path} className={`DropdownItem ${location.pathname === path ? 'active' : ''}`}>
                            {label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
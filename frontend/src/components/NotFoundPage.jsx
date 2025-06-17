import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import NavBarLoggedIn from '../components/NavBarLoggedIn.jsx'
import { useUser } from './UserContext.jsx';
import fourtyK from '../assets/pictures/40k.png'
import AOS from '../assets/pictures/AOS.png'
import TOW from '../assets/pictures/TOW.png'
import fourtyKLogo from '../assets/pictures/40kLogo.png'
import AOSLogo from '../assets/pictures/AOSLogo.png'
import TOWLogo from '../assets/pictures/TOWLogo.png'
import { useState, useEffect } from 'react';

const logos = [fourtyKLogo, AOSLogo, TOWLogo];

function NotFoundPage() {
    const { currentUser } = useUser();
    const [currentLogoIndex, setCurrentLogoIndex] = useState(0);


    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentLogoIndex(prevIndex => (prevIndex + 1) % logos.length);
        }, 3000);

        return () => {
            clearInterval(interval);  // Cleanup on unmount
        }
    }, []);

    return (
        <div className="homepage">
            {!currentUser ? (
                <NavBar />
            ) : (<NavBarLoggedIn />)
            }

            <div className="not-found">
                <h3>Error: 404</h3>
                <p>You entered the Warp now..</p>
                <p>This page doesn't exist!</p>
            </div>
        </div>
    )
}

export default NotFoundPage;
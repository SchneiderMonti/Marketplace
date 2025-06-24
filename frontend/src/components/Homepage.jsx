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

function HomePage() {
    const { currentUser } = useUser();
    const [currentLogoIndex, setCurrentLogoIndex] = useState(0);


    // For changing the Logo of the Warhammer games
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentLogoIndex(prevIndex => (prevIndex + 1) % logos.length);
        }, 3000);

        return () => {
            clearInterval(interval);  // Cleanup on unmount
        }
        }, []);

    return (
        // Conditional rendering used for NavBar - user logged in? NavBarLoggedIn
        <div className="homepage">
            {!currentUser ? (
            <NavBar />
            ) : (<NavBarLoggedIn />)
            }

            <div className="homepageLogo">
                <img src={logos[currentLogoIndex]} alt="Rotating Logo" />
            </div>

            <div className="homepagePictures">
                <Link to="/minis/game/0">
                    <div>
                    <img src={fourtyK} alt="40k" />
                    </div>
                </Link>

                <Link to="/minis/game/1">
                    <div>
                    <img src={AOS} alt="AOS" />
                    </div>
                </Link>

                <Link to="/minis/game/2">
                    <div>
                    <img src={TOW} alt="TOW" />
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default HomePage;
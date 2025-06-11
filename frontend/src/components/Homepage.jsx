import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { useUser } from './UserContext.jsx';
import fourtyK from '../assets/pictures/40k.png'
import AOS from '../assets/pictures/AOS.png'
import TOW from '../assets/pictures/TOW.png'
import fourtyKLogo from '../assets/pictures/40kLogo.png'
import AOSLogo from '../assets/pictures/AOSLogo.png'
import TOWLogo from '../assets/pictures/TOWLogo.png'
import { useState, useEffect } from 'react';

function HomePage() {
    const { currentUser, clearUser, loading } = useUser();
    console.log(currentUser);

    const logos = [fourtyKLogo, AOSLogo, TOWLogo];
    const [currentLogoIndex, setCurrentLogoIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentLogoIndex(prevIndex => (prevIndex + 1) % logos.length);
        }, 3000);

        return () => clearInterval(interval);  // Cleanup on unmount
    }, [logos.length]);

    return (
        <div className="homepage">
            <NavBar />

            {!currentUser ? (
                <p>Hello Guest</p>
            ): ( <p>Hello {currentUser.username}</p>)}

            <div className="homepageLogo">
                <img src={logos[currentLogoIndex]} alt="Rotating Logo" />
            </div>

            <div className="homepagePictures">
                <Link to="/minis/game/0">
                    <img src={fourtyK} alt="40k" />
                </Link>

                <Link to="/minis/game/1">
                    <img src={AOS} alt="AOS" />
                </Link>

                <Link to="/minis/game/3">
                    <img src={TOW} alt="TOW" />
                </Link>
            </div>
        </div>
    )
}

export default HomePage;
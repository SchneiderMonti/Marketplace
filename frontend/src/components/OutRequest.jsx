import {purchases} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';
import {toast} from "react-toastify";

function OutRequest() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();

    // This prevents the user from going to certain routes when not logged in redirecting to login
    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
            toast.error("You need to sign up first!");
        }
    }, [])

    const fetchMini = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await purchases();
            setMinis(data);
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
                navigate('/login');
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!loading) {
            void fetchMini();
        }
    }, [loading]); // also rerun if id changes

    if (isLoading || loading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="UserScreen">
            <NavBarLoggedIn />
            <h3>
                {currentUser.username}'s Profile!
            </h3>

            <div className="profile-page-container">

                {/* Sidebar */}
                <div className="profile-sidebar">
                    <Link to='/minis/sell'>
                        <p>Your Miniatures</p>
                    </Link>
                    <Link to="/minis/request">
                        <p>Incoming Requests</p>
                    </Link>
                    <Link to="/minis/outRequest" style={{ backgroundColor: "#2B2F31"}}>
                        <p>Outgoing Requests</p>
                    </Link>
                    <Link to="/minis/sold">
                        <p>Your Sold Items</p>
                    </Link>
                    <Link to="/minis/bought">
                        <p>Your Bought Items</p>
                    </Link>
                    <Link to="/users/update">
                        <p>Profile Settings</p>
                    </Link>
                </div>

                {/* Main Content */}
                <div className="sold-items-grid">
                    {minis.map(mini => (

                        <div key={mini.id} className="sold-item-card">

                            <div className={`sold-item-header ${mini.isAuction ? 'auction' : 'fixed'}`}>
                                {mini.isAuction ? 'Auction' : 'Fixed Price'}
                            </div>

                            <div className="sold-item-info">
                                <div className="sold-item-image">
                                    {mini.images && mini.images.length > 0 ? (
                                        <img src={mini.images[0].url} alt={mini.title} />
                                    ) : (
                                        <div>No Image</div>
                                    )}
                                </div>

                                <div className="sold-item-content">
                                    <h4>{mini.title}</h4>
                                    <p>
                                        {mini.isAuction
                                            ? `Auction currently at ${(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $`
                                            : `Fixed Price: ${mini.price} $`}
                                    </p>

                                    <div className="sold-item-details">
                                        <p>Pieces: {mini.pieces}</p>
                                        <p>Condition: {mini.minicondi}</p>
                                        <p>Assembled: {mini.assembled ? 'Yes' : 'No'} / Colored: {mini.colored ? 'Yes' : 'No'}</p>
                                        <p>Game: {mini.game}</p>

                                        <div className="sold-item-buyer">
                                            <p className="label">Your message: </p> <p className="gold"> {mini.requestText} </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sold-item-actions">
                                <Link to={`/minis/${mini.id}`}>
                                    <button className="cta-blue">Look at details</button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default OutRequest;
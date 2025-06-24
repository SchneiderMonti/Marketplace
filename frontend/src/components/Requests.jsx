import {createUser, finalizePurchase, getRequest, soldItems} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';
import {toast} from "react-toastify";

function Request() {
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
            const data = await getRequest();  // <-- THIS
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

    // Button in Mini-Detail-card will allow seller to choose a buyer!
    const handleFinalizePurchase = async (mini) => {
        setIsLoading(true);
        setError('');
        const confirm = window.confirm(`Are you sure you want to sell to ${mini.buyerUsername}?`);

        if (confirm) {
            // user clicked "OK"
            await handleFinalizePurchase(mini);
        } else {
            // user clicked "Cancel"
            console.log("User cancelled the sale");
        }
        try {
            const request = {
                miniatureId: mini.id,
                buyerId: mini.buyerId,
                finalPrice: mini.currentPrice
            };

            const response = await finalizePurchase(request.miniatureId, request.buyerId, request.finalPrice);
            console.log('Transaction successful', response);

        } catch (error) {
            setError(error.message);
            console.error('Finalize purchase error:', error.message);
        } finally {
            setIsLoading(false);
            window.location.reload();
        }
    };

    useEffect(() => {
        if (!loading) {
            void fetchMini();
        }
    }, [loading]);

    if (isLoading || loading) return <div className="loadingDiv">Loading your incoming requests...</div>;
    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>;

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
                    <Link to="/minis/request" style={{ backgroundColor: "#2B2F31"}}>
                        <p>Incoming Requests</p>
                    </Link>
                    <Link to="/minis/outRequest">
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

                        <div key={mini.requestId} className="sold-item-card">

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
                                            ? `Auction currently at ${(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $ (ends in 2 days)`
                                            : `Fixed Price: ${mini.price} $`}
                                    </p>

                                    <div className="sold-item-details">
                                        <p>Pieces: {mini.pieces}</p>
                                        <p>Condition: {mini.minicondi}</p>
                                        {/* You can add more details later */}
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Request sent by:</p> <p className="gold">"{mini.buyerUsername}"</p>
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Email Address:</p> <p className="gold"> {mini.buyerEmail}</p>
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Message:</p> <p className="gold"> {mini.requestText}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="sold-item-actions">
                                <Link to={`/minis/${mini.id}`}>
                                    <button className="cta-blue">Look at details</button>
                                </Link>
                                <button
                                    className="cta-green"
                                    onClick={async () => {
                                        const confirm = window.confirm(`Are you sure you want to sell to "${mini.buyerUsername}"?`);
                                        if (confirm) {
                                            await handleFinalizePurchase(mini);
                                        }
                                    }}
                                >
                                    Accept this request!
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default Request;
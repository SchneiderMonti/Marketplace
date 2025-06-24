import {boughtItems, soldItems} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';
import {toast} from "react-toastify";

function SoldItems() {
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

    // fetching your bought items - sending not logged-in users to the login page
    // We do not need id here since we handle this via /users/me route in the backend
    const fetchMini = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await boughtItems();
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

    // Mounting this function when Context is ready - prevents premature API call
    useEffect(() => {
        if (!loading) { // loading comes from UseContext avoiding loading the miniatures before having the currentUser
            void fetchMini();
        }
    }, [loading]);

    if (isLoading || loading) return <div className="loadingDiv">Loading sold items...</div>;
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
                    <Link to="/minis/request">
                        <p>Incoming Requests</p>
                    </Link>
                    <Link to="/minis/outRequest">
                        <p>Outgoing Requests</p>
                    </Link>
                    <Link to="/minis/sold">
                        <p>Your Sold Items</p>
                    </Link>
                    <Link to="/minis/bought" style={{ backgroundColor: "#2B2F31"}}>
                        <p>Your Bought Items</p>
                    </Link>
                    <Link to="/users/update">
                        <p>Profile Settings</p>
                    </Link>
                </div>

                {/* Mini Cards */}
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
                                            ? `Auction currently at ${(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $ (ends in 2 days)`
                                            : `Fixed Price: ${mini.price} $`}
                                    </p>

                                    <div className="sold-item-details">
                                        <p>Pieces: {mini.pieces}</p>
                                        <p>Condition: {mini.minicondi}</p>
                                        {/* You can add more details later */}
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Bought from:</p> <p className="gold"> {mini.sellerUsername}</p>
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">for the price of:</p> <p className="gold"> {mini.currentPrice} $</p>
                                    </div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Email Address:</p> <p className="gold"> {mini.sellerEmail}</p>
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
export default SoldItems;
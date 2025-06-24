import {deleteMini, deleteUser, getMyMinis} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';
import {toast} from "react-toastify";

function MySellList() {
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
            const data = await getMyMinis();
            setMinis(data.minis.minis);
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
    }, [loading]);


    // Replacing stored values {0, 1, 2} with the actual game titles!
    const getGameName = (game) => {
        switch (game) {
            case 0:
                return "Warhammer 40K";
            case 1:
                return "Warhammer Age of Sigmar";
            case 2:
                return "Warhammer The Old Worlds";
            default:
                return "Unknown Game";
        }
    };


    // Deleting Minis with a window.confirm to ask again!
    const handleDeleteMini = async (e, id) => {
        e.preventDefault();

        const confirmed = window.confirm("Are you sure you want to delete this miniature? This action cannot be undone.");
        if (!confirmed) return;

        setIsLoading(true);
        setError('');

        try {
            await deleteMini(id);
            console.log('Miniature deleted successfully');
            await fetchMini(); // re-fetch updated list
            toast.success('Miniature deleted successfully!');
        } catch (error) {
            setError(error.message);
            console.error('Delete miniature error:', error.message);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || loading) return <div className="loadingDiv">Loading items...</div>
    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="UserScreen">
            <NavBarLoggedIn />
            <h3 >
                {currentUser.username}'s Profile!
            </h3>

            <div className="profile-page-container">

                <div className="profile-sidebar">
                    <Link to='/minis/sell' style={{ backgroundColor: "#2B2F31"}}>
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
                                    {mini.isAuction ? `Auction currently at ${(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $` : `Fixed Price: ${mini.price} $`}
                                </p>

                                <div className="sold-item-details">
                                    <p>Pieces: {mini.pieces}</p>
                                    <p>Condition: {mini.minicondi}</p>
                                    <p>Assembled: {mini.assembled ? 'Yes' : 'No'} / Colored: {mini.colored ? 'Yes' : 'No'}</p>
                                    <p>Game: {getGameName(mini.game)}</p>
                                </div>

                                    {mini.isAuction
                                        ? <div className="sold-item-auction">
                                        <div className="sold-item-buyer">
                                            <p className="label">Bidding Count:</p>
                                            <p className="gold">{mini.bidCount ?? 0}</p>
                                        </div>
                                            <div className="sold-item-buyer">
                                                <p className="label">Ends in </p>
                                                <p className="gold">
                                                    {Math.max(
                                                        0,
                                                        Math.ceil((new Date(mini.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
                                                    )} days
                                                </p>

                                        </div>
                                        </div>
                                        : <div className="sold-item-buyer">
                                            <p className="label">Request Count: </p>
                                            <p className="gold">{mini.requestCount ?? 0} </p>
                                        </div>}

                            </div>
                            </div>

                            <div className="sold-item-actions">
                                <button className="cta-red" onClick={(e) => handleDeleteMini(e, mini.id)}>DELETE</button>
                                <Link to={`/minis/${mini.id}/update`}>
                                    <button className="cta-blue" >EDIT</button>
                                </Link>
                                <Link to={`/minis/${mini.id}`}>
                                    <button className="cta-green">DETAILS</button>
                                </Link>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MySellList;
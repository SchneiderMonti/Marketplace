import {getBiddingHistory, getMiniById, placeBid, sendRequest} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import { useUser } from './UserContext.jsx';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import {toast} from "react-toastify";
import NotFoundPage from "./NotFoundPage.jsx";

function MiniById() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [minis, setMinis] = useState([]);
    const [biddingHistory, setBiddingHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();
    const [bidAmount, setBidAmount] = useState('');
    const [request, setRequest] = useState('');
    const { id } = useParams();


    // fetching Minis and all we need for them
    const fetchMini = async () => {
        setIsLoading(true);
        setError('');

        try {
            const bidding = await getBiddingHistory(id)
            const data = await getMiniById(id);

            if (!data) {
                setError('Mini not found');
                return;
            }

            setMinis([data]);
            setBiddingHistory(bidding);
            console.log(bidding);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!loading) {
            void fetchMini();
        }
    }, [loading, id]);

    // Following two functions: Functionality of requesting depending on either auction or fixed price!

    const handlePlaceBid = async () => {
        if (!currentUser) {
            toast.error("You need to be logged in to place a bidding!");
            navigate("/login");
        } else {

            try {
                await placeBid(minis[0].id, parseFloat(bidAmount));
                await sendRequest(minis[0].id, bidAmount);
                toast.success('Bid placed successfully');
                await fetchMini();  // refresh data after bid
            } catch (err) {
                console.error("Bid failed:", err);
                toast.error(err.message);
            }
        }
    };

    const handleSendRequest = async () => {
        if (!currentUser) {
            toast.error("You need to be logged in to send a request!");
            navigate("/login");
            if (!request) {
                toast.error("Please enter some text!");
            }
        } else {
            try {
                await sendRequest(minis[0].id, request);  // ✅ send requestText instead of bidAmount
                await fetchMini();  // optional: refresh data if needed
                toast.success('Request was sent!');
                navigate(-1)
            } catch (err) {
                toast.error("Request failed:", err);
                alert(err.message);
            }
        }
    };



    if (isLoading || loading) return <div className="loadingDiv">Loading miniature...</div>

    if (error) return <NotFoundPage />

    return (
        <div className="UserScreen">
            {!currentUser ? <NavBar /> : <NavBarLoggedIn />}
            <div className="mini-grid">
                {minis.map(mini => (
                    <div key={mini.id} className="mini-detailed-card">

                        {/* Display all images */}
                        <div className="miniature-images">
                            {mini.images && mini.images.length > 0 ? (
                                <>
                                    <button className="image-navigation"
                                        onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? mini.images.length - 1 : prev - 1))}
                                    >
                                        PREV
                                    </button>
                                    <div className="image-container">
                                    <img
                                        className="miniature-image-detail"
                                        src={mini.images[currentImageIndex].url}
                                        alt={`Image of ${mini.title}`}
                                    />
                                    </div>

                                        <button className="image-navigation"
                                            onClick={() => setCurrentImageIndex((prev) => (prev === mini.images.length - 1 ? 0 : prev + 1))}
                                        >
                                            NEXT
                                        </button>
                                </>
                            ) : (
                                <div className="miniature-image-detail">No Image</div>
                            )}
                        </div>
                        <div className="Info">
                        {!mini.isAuction ? (
                            <div className="detail-auction">
                                <h2 className="label">{mini.title}</h2>
                                <div className="selling-details">
                                    <p className="label">Price for this Miniature:</p> <p> {mini.price} $</p>
                                </div>

                                <div className="place-bidding">
                                <input
                                    type="text"
                                    value={request}
                                    onChange={(e) => setRequest(e.target.value)}
                                    placeholder="Enter your request message!"
                                />
                                <button className="cta-green" onClick={handleSendRequest}>Send your Request</button>
                                </div>
                            </div>
                        ) : (
                            <div className="detail-auction">
                                <h2 className="label">{mini.title}</h2>
                                <div className="selling-details">
                                    <p className="label">Starting price: </p> <p> {mini.price} $</p>
                                </div>
                                <div className="selling-details">
                                    <p className="label">Currently the highest bid is: </p><p> {mini.currentPrice} $</p>
                                </div>
                                <div className="selling-details">
                                <p className="label">Ends in </p>
                                    <p className="gold">
                                        {Math.max(
                                            0,
                                            Math.ceil((new Date(mini.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
                                    )} days
                                    </p>
                                </div>
                                <div className="place-bidding">
                                <input
                                    type="number"
                                    value={bidAmount}
                                    onChange={(e) => setBidAmount(e.target.value)}
                                    placeholder="Enter your bid"
                                />
                                <button className="cta-green" onClick={handlePlaceBid}>Place Bidding</button>
                                </div>
                            </div>
                        )}
                            <div className="specs">
                                <div className="specs-details">
                                    <p className="label">Pieces:</p> <p>{mini.pieces}</p>
                                </div>
                                <div className="specs-details">
                                    <p className="label">Includes Cards: </p> {!mini.includesCards ? (<p>No</p>) : (<p>Yes</p>)}
                                </div>
                                <div className="specs-details">
                                    <p className="label">Assembled / Colored:</p> {!mini.assembled ? (<p>No</p>) : (<p>Yes</p>) } / {!mini.colored ? (<p>No</p>) : (<p>Yes</p>) }
                                </div>
                                <div className="specs-details">
                                    <p className="label">Condition:</p> <p>{mini.minicondi}</p>
                                </div>
                            </div>

                        </div>
                        <div className="description">
                            <p>{mini.description}</p>
                        </div>
                        {biddingHistory ? (
                            <div>

                                {biddingHistory.map(item =>(
                                    <div className="biddingHistory-details" key={item.id}>
                                        <p className="gold">{item.username} </p>
                                        <p> placed a bid of </p>
                                        <p className="gold"> {item.bidAmount}$</p>
                                    </div>
                                )) }
                            </div>
                        ) : null}

                    </div>
                ))}
            </div>
        </div>
    );
}

export default MiniById;
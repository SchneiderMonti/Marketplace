import {getMiniById, placeBid, sendRequest} from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import { useUser } from './UserContext.jsx';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import {toast} from "react-toastify";

function MiniById() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();
    const [bidAmount, setBidAmount] = useState('');
    const [request, setRequest] = useState('');
    const { id } = useParams();

    const fetchMini = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await getMiniById(id);
            setMinis(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const addToCart = () => {
        const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
        if (!existingCart.includes(minis[0].id)) {
            existingCart.push(minis[0].id);
            localStorage.setItem("cart", JSON.stringify(existingCart));
            console.log(existingCart);
        }
    };

    const handlePlaceBid = async () => {
        if (!currentUser) {
            alert("You need to be logged in to place biddings!");
            navigate("/login");
        } else {

            try {
                await placeBid(minis[0].id, parseFloat(bidAmount));
                toast.success('Bid placed successfully');
                await fetchMini();  // refresh data after bid
            } catch (err) {
                console.error("Bid failed:", err);
                alert(err.message);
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

    useEffect(() => {
        if (!loading) {
            void fetchMini();
        }
    }, [loading, id]);

    if (isLoading || loading) return <div className="loadingDiv">Loading miniature...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="UserScreen">
            {!currentUser ? <NavBar /> : <NavBarLoggedIn />}
            <p>Welcome {currentUser?.username}!</p>

            <div className="user-grid">
                {minis.map(mini => (
                    <div key={mini.id} className="user-card">
                        <div className="userDisplay">
                            <p className="userName">{mini.title} ({mini.minicondi})</p>
                            <p>Price: {mini.price} € | Pieces: {mini.pieces}</p>
                        </div>

                        {!mini.isAuction ? (
                            <>
                                <input
                                    type="text"
                                    value={request}
                                    onChange={(e) => setRequest(e.target.value)}
                                    placeholder="Enter your request message!"
                                />
                                <button onClick={handleSendRequest}>Place Bid</button>
                            </>
                        ) : (
                            <>
                                <p>Current bid: {mini.currentPrice || mini.price} €</p>
                                <input
                                    type="number"
                                    value={bidAmount}
                                    onChange={(e) => setBidAmount(e.target.value)}
                                    placeholder="Enter your bid"
                                />
                                <button onClick={handlePlaceBid}>Place Bid</button>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MiniById;
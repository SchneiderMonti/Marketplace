import { getMinisByGame } from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';


function Marketplace() {
    const [minis, setMinis] = useState([]);
    const { id } = useParams();
    const { currentUser } = useUser();


    useEffect(() => {
        async function fetchMinis() {
            try {
                const data = await getMinisByGame(id);
                setMinis(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchMinis();
    }, [id]);

    return (
        <div className="UserScreen">
            {!currentUser ? (
                <NavBar />
            ) : (<NavBarLoggedIn />)
            }

            <div className="user-grid">
                {minis.map(mini => {
                    const firstImage = mini.images && mini.images.length > 0
                        ? mini.images[0].url
                        : null;

                    return (
                        <div key={mini.id} className={`mini-card ${mini.isAuction ? 'auction' : 'fixed'}`}>
                            {/* Header */}
                            <div className={`mini-header ${mini.isAuction ? 'auction' : 'fixed'}`}>
                                {mini.isAuction ? 'Auction' : 'Fixed Price'}
                            </div>

                            {/* Image */}
                            <div className="mini-image">
                                {firstImage ? (
                                    <img src={firstImage} alt={mini.title} />
                                ) : (
                                    <div className="no-image">No Image</div>
                                )}
                            </div>

                            {/* Title & Price */}
                            <div className="mini-content">
                                <h4>{mini.title}</h4>
                                {mini.isAuction ? (
                                    <p>Auction currently at {(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $</p>
                                ) : (
                                    <p>Fixed Price: {mini.price} $</p>
                                )}
                            </div>

                            {/* Button */}
                            <div className="mini-button">
                                {mini.isAuction ? (
                                    <Link to={`/minis/${mini.id}`}>
                                    <button className="auction-btn">Start Bidding</button>
                                    </Link>
                                ) : (
                                    <Link to={`/minis/${mini.id}`}>
                                        <button className="fixed-btn">View Details</button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}

export default Marketplace;
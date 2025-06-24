import { getMinisByGame } from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';
import NotFoundPage from "./NotFoundPage.jsx";

function Marketplace() {
    const [minis, setMinis] = useState([]);
    const [error, setError] = useState('');
    const [filteredMinis, setFilteredMinis] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOption, setSortOption] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const { id } = useParams();
    const { currentUser } = useUser();

    useEffect(() => {
        async function fetchMinis() {
            try {
                const data = await getMinisByGame(id);


                if (!data || data.length === 0) {
                    setError("No miniatures found for this game.");
                    return;
                }
                setMinis(data);
                setFilteredMinis(data);
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        }

        fetchMinis();
    }, [id]);

    // Filtering functionality
    useEffect(() => {
        // Create a shallow copy of the full miniatures list
        let filtered = [...minis];

        // Apply search term filtering by title (case-insensitive)
        if (searchTerm) {
            filtered = filtered.filter(mini =>
                mini.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by type: either auction or fixed price
        if (typeFilter === "auction") {
            filtered = filtered.filter(mini => mini.isAuction);
        } else if (typeFilter === "fixed") {
            filtered = filtered.filter(mini => !mini.isAuction);
        }

        // Apply sorting based on selected option
        if (sortOption === "priceLowHigh") {
            filtered.sort((a, b) => (a.currentPrice || a.price) - (b.currentPrice || b.price));
        } else if (sortOption === "priceHighLow") {
            filtered.sort((a, b) => (b.currentPrice || b.price) - (a.currentPrice || a.price));
        } else if (sortOption === "newest") {
            filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        } else if (sortOption === "oldest") {
            filtered.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        }

        // Update the filtered miniatures to be rendered
        setFilteredMinis(filtered);
    }, [searchTerm, sortOption, typeFilter, minis]);

    if (error) return <NotFoundPage />

    return (
        <div className="UserScreen">
            {!currentUser ? <NavBar /> : <NavBarLoggedIn />}

            <label htmlFor="filters"></label>
            <div id="filters" className="filters">
                <div className="yellow-cta">

                    <label htmlFor="SortBy" style={{ display: 'hidden' }}>Sort by:</label>
                    <select
                        id="SortBy"
                        className="cta-yellow"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="">Sort by</option>
                        <option value="priceLowHigh">Price Low to High</option>
                        <option value="priceHighLow">Price High to Low</option>
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                    </select>

                    <label htmlFor="FilterBy" style={{ display: 'hidden' }}>Filter by:</label>
                    <select
                        id="FilterBy"
                        className="cta-yellow"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="">All Types</option>
                        <option value="auction">Auctions Only</option>
                        <option value="fixed">Fixed Price Only</option>
                    </select>

                </div>
                <input
                    className="search"
                    type="text"
                    placeholder="Search by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Link to={`/minis/add`}>
                    <button className="cta-green">Upload Yours!</button>
                </Link>
            </div>

            <div className="user-grid">
                {filteredMinis.map(mini => {
                    const firstImage = mini.images?.[0]?.url || null;

                    return (
                        <div key={mini.id} className={`mini-card ${mini.isAuction ? 'auction' : 'fixed'}`}>
                            <div className={`mini-header ${mini.isAuction ? 'auction' : 'fixed'}`}>
                                {mini.isAuction ? 'Auction' : 'Fixed Price'}
                            </div>

                            <div className="mini-image">
                                {firstImage ? (
                                    <img src={firstImage} alt={mini.title} />
                                ) : (
                                    <div className="no-image">No Image</div>
                                )}
                            </div>

                            <div className="mini-content">
                                <h4>{mini.title}</h4>
                                {mini.isAuction ? (
                                    <div>
                                    <div className="sold-item-buyer">
                                        <p className="label">Latest Bid: </p> <p className="gold"> {(mini.currentPrice && mini.currentPrice !== 0) ? mini.currentPrice : mini.price} $</p>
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

                                ) : (
                                    <p>Fixed Price: {mini.price} $</p>
                                )}
                            </div>

                            <div className="mini-button">
                                <Link to={`/minis/${mini.id}`}>
                                    <button className={mini.isAuction ? "auction-btn" : "fixed-btn"}>
                                        {mini.isAuction ? "Start Bidding" : "View Details"}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
            <p className="auction-info">All Auctions automatically end in exactly 1 month from the point where the Miniature is uploaded!</p>
        </div>
    );
}

export default Marketplace;
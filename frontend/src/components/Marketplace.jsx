import { getMinisByGame } from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import { useUser } from './UserContext.jsx';

function Marketplace() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();
    const { id } = useParams();

    const fetchMinis = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await getMinisByGame(id);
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
            void fetchMinis();
        }
    }, [loading, id]); // also rerun if id changes

    if (isLoading || loading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="UserScreen">
            <NavBar />
            <p>Welcome {currentUser?.username}!</p>

            <div className="user-grid">
                {minis.map(mini => (
                    <div key={mini.id} className="user-card">
                        <div className="userDisplay">
                            <p className="userName">{mini.id} {mini.minicondi}</p> <br />
                            <p className="userEmail">{mini.price} {mini.pieces}</p>
                        </div>
                        <Link to={`/users/${mini.id}`}>
                            <button>Look at details</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default Marketplace;
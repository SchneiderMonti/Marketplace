import { getMiniById } from "../services/apiServices.js";
import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NavBar from "./NavBar.jsx";
import { useUser } from './UserContext.jsx';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";

function MiniById() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();
    const { id } = useParams();

    const fetchMini = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await getMiniById(id);
            setMinis(data);
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!loading) {
            void fetchMini();
        }
    }, [loading, id]); // also rerun if id changes

    if (isLoading || loading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}</div>

    return (
        <div className="UserScreen">
            {!currentUser ? (
                <NavBar />
            ) : (<NavBarLoggedIn />)
            }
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
export default MiniById;
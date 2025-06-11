import {getMinis} from "../services/apiServices.js";
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import NavBar from "./NavBar.jsx";
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import { useUser } from './UserContext.jsx';




function Marketplace() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, clearUser, loading } = useUser();
    const navigate = useNavigate();

    const fetchMinis = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await getMinis();
            setMinis(data.minis);
            console.log(data);
            console.log(currentUser)
        } catch (error) {
            setError(error.message);
            if (error.status === 401 || error.status === 403) {
                navigate('/login')
            }
        } finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        if (!loading) {
            void fetchMinis();
        }
    }, [loading]);



    if (isLoading || loading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}
    </div>


    return (
        <div className="UserScreen">
            <NavBarLoggedIn />
            {loading ? (
                <p>Loading...</p>
            ) : (
                <p>Welcome {currentUser?.username}!</p>
            )}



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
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

    const addToCart = () => {
        const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
        if (!existingCart) {
            localStorage.setItem("cart", JSON.stringify(minis[0].id));
            console.log(localStorage.getItem("cart"));
            const existingCart = JSON.parse(localStorage.getItem("cart"));
            console.log(existingCart);

        } else {
            if (!existingCart.includes(minis[0].id)) {
                existingCart.push(minis[0].id);
                localStorage.setItem("cart", JSON.stringify(existingCart));
                console.log(existingCart);
            }
        }
    }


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
                       <button onClick={addToCart}> Add to shopping cart!</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default MiniById;
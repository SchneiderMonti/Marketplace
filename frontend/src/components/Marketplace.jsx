import {getMinis} from "../services/apiServices.js";
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import NavBar from "./NavBar.jsx";


function Marketplace() {
    const [minis, setMinis] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchMinis = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await getMinis();
            setMinis(data.minis);
            console.log(data);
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
        void fetchMinis();
    }, [])



    if (isLoading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}
    </div>


    return (
        <div className="UserScreen">
            <NavBar />

            <div className="mainContainer">

                {/*<h1>Welcome Back {currentUser.name} {currentUser.surname}</h1>*/}
                <h3>Here you can see all current users!</h3>
            </div>

            <div className="Nav">

                <Link to="/users/new" className="button-link">
                    <button>Sign up a new Avenger!</button>
                </Link>
            </div>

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
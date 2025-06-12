import { Link, useNavigate } from 'react-router-dom';
import { getMiniById } from "../services/apiServices.js";
import { useEffect, useState } from "react";
import NavBarLoggedIn from "../components/NavBarLoggedIn.jsx";
import NavBar from "./NavBar.jsx";
import { useUser } from "./UserContext.jsx";

function ShoppingCart() {
    const [minis, setMinis] = useState([]);
    const { currentUser, loading } = useUser();

    const display = async () => {
        const cart = localStorage.getItem('cart');
        const loadedMinis = [];
        // console.log(cart);

        if (cart) {
            const parsedCart = JSON.parse(cart);

            for (const item of parsedCart) {
                const mini = await getMiniById(item);  // assuming this returns a mini object
                loadedMinis.push(mini[0]);
                // console.log(loadedMinis);
            }
        }
        setMinis(loadedMinis);
    };

    useEffect(() => {
        void display();
    }, []);

    return (
        <div>
            {!currentUser ? <NavBar /> : <NavBarLoggedIn />}
            <h1>Your Shopping Cart</h1>
            {minis.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="cart-grid">
                    {minis.map((mini) => (
                        <div key={mini.id} className="cart-item">
                            <h3>{mini.title}</h3>
                            <p>Price: {mini.price} €</p>
                            <Link to={`/minis/${mini.id}`}>
                                <button>View Details</button>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ShoppingCart;
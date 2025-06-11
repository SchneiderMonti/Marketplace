import {Link, useNavigate} from 'react-router-dom';
import { logout } from '../services/apiServices.js';
import { useUser } from './UserContext.jsx';
import {useEffect} from "react";

export default function Logout() {
    const navigate = useNavigate();
    const { setCurrentUser } = useUser();

    const handleLogout = async () => {
        try {
            await logout();         // calls your backend: clears accessToken cookie
            setCurrentUser(null);   // clears frontend state (UserContext)
        } catch (err) {
            console.error("Logout failed:", err);
        } finally {
            navigate("/")
        }
    };

    useEffect(() => {
        void handleLogout();
    }, [])


}
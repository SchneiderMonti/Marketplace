import {useNavigate} from 'react-router-dom';
import { logout } from '../services/apiServices.js';
import { useUser } from './UserContext.jsx';
import {useEffect} from "react";
import {toast} from "react-toastify";

export default function Logout() {
    const navigate = useNavigate();
    const { setCurrentUser } = useUser();

    const handleLogout = async () => {
        try {
            await logout();         // calls your backend: clears accessToken cookie
            setCurrentUser(null);   // clears frontend state (UserContext)
            toast.success("You are logged out");
        } catch (err) {
            console.error("Logout failed:", err);
            toast.error(err.message);
        } finally {
            navigate("/")
        }
    };

    useEffect(() => {
        void handleLogout();
    }, [])


}
import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { useUser } from './UserContext.jsx';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";
import {useEffect} from "react";


function HomePage() {
    const { currentUser, clearUser, loading } = useUser();
    console.log(currentUser);


    return (
        <div>
            <NavBar />

            {!currentUser ? (
                <p>Hello Guest</p>
            ): ( <p>Hello {currentUser.username}</p>)}



        </div>
    )
}
export default HomePage
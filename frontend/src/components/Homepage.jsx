import { Link } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { useUser } from './UserContext.jsx';
import NavBarLoggedIn from "./NavBarLoggedIn.jsx";


function HomePage() {
    const { currentUser, loading } = useUser();

    return (
        <div>
            {!currentUser ? (
                <NavBar />
            ) : (
                <NavBarLoggedIn />
            )}

            <p> Hello </p>


        </div>
    )
}
export default HomePage
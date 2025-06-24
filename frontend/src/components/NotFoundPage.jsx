import NavBar from '../components/NavBar'
import NavBarLoggedIn from '../components/NavBarLoggedIn.jsx'
import { useUser } from './UserContext.jsx';

function NotFoundPage() {
    const { currentUser } = useUser();


    return (
        <div className="homepage">
            {!currentUser ? (
                <NavBar />
            ) : (<NavBarLoggedIn />)
            }

            <div className="not-found">
                <h3>Error: 404</h3>
                <p>You entered the Warp now..</p>
                <p>This page doesn't exist!</p>
            </div>
        </div>
    )
}

export default NotFoundPage;
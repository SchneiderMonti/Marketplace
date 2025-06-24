import {Link, useNavigate } from 'react-router-dom'
import {deleteUser, getCurrentUser, updateUser} from "../services/apiServices.js";
import {useEffect, useState} from "react";
import NavBarLoggedIn from "../components/NavBarLoggedIn.jsx";
import {useUser} from "./UserContext.jsx";
import {toast} from "react-toastify";


function UpdateUser() {
    const [newUserName, setNewUserName] = useState("");
    const [newUserSurname, setNewUserSurname] = useState("");
    const [newUserEmail, setNewUserEmail] = useState("");
    const [newUserHandle, setNewUserHandle] = useState();
    const [newUserPassword, setNewUserPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const {setCurrentUser, currentUser} = useUser();
    const navigate = useNavigate();


    // This prevents the user from going to certain routes when not logged in redirecting to login
    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
            toast.error("You need to sign up first!");
        }
    }, [])

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const newUser = {
                name: newUserName,
                surname: newUserSurname,
                username: newUserHandle,
                email: newUserEmail,
                password: newUserPassword,
            };
            const updatedUser = await updateUser(newUser);
            console.log('User updated:', updatedUser);
            const user = await getCurrentUser();
            setCurrentUser(user)
            toast.success('User updated!');

            navigate('/minis/sell');


        } catch (error) {
            setError(error.message);
            console.error('Create user error:', error.message);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteUser = async (e) => {
        e.preventDefault();

        const confirmed = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
        if (!confirmed) return;

        setIsLoading(true);
        setError('');

        try {
            await deleteUser(currentUser.id);
            console.log('User deleted successfully');
            setCurrentUser(null);
            navigate('/logout');
            toast.success('User deleted successfully');
        } catch (error) {
            setError(error.message);
            console.error('Delete user error:', error.message);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };



    if (isLoading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{color: 'red'}}>{error}
        <Link to={`/`}>
            <button>Go back to Users!</button>
        </Link>
    </div>


    return (
        <div className="UserScreen">
            <NavBarLoggedIn/>
            <h3>
                {!currentUser ? "Loading..." : `${currentUser.username}'s Profile!`}
            </h3>

            <div className="profile-page-container">

                {/* Sidebar */}
                <div className="profile-sidebar">
                    <Link to='/minis/sell'>
                        <p>Your Miniatures</p>
                    </Link>
                    <Link to="/minis/request">
                        <p>Incoming Requests</p>
                    </Link>
                    <Link to="/minis/outRequest">
                        <p>Outgoing Requests</p>
                    </Link>
                    <Link to="/minis/sold">
                        <p>Your Sold Items</p>
                    </Link>
                    <Link to="/minis/bought">
                        <p>Your Bought Items</p>
                    </Link>
                    <Link to="/users/update" style={{ backgroundColor: "#2B2F31"}}>
                        <p>Profile Settings</p>
                    </Link>
                </div>

                {/* Main Content */}
                <div className="UpdateUser">
                    <form onSubmit={handleUpdateUser} className="register-edit-form">

                        <label htmlFor="Name">First Name:</label>
                        <input
                            type="text"
                            id="Name"
                            value={newUserName}
                            onChange={(e) => setNewUserName(e.target.value)}
                            required
                        /> <label htmlFor="Surname">Surname:</label>
                        <input
                            type="text"
                            id="Surname"
                            value={newUserSurname}
                            onChange={(e) => setNewUserSurname(e.target.value)}
                            required
                        /> <label htmlFor="Username">Username:</label>
                        <input
                            type="text"
                            id="Username"
                            value={newUserHandle}
                            onChange={(e) => setNewUserHandle(e.target.value)}
                            required
                        /> <label htmlFor="Email">Email:</label>
                        <input
                            type="text"
                            id="Email"
                            value={newUserEmail}
                            onChange={(e) => setNewUserEmail(e.target.value)}
                        /> <label htmlFor="Password">Password:</label>
                        <input
                            type="password"
                            id="Password"
                            value={newUserPassword}
                            onChange={(e) => setNewUserPassword(e.target.value)}
                        /> <br />
                        <div className="Nav">
                            <button className="cta-red" onClick={handleDeleteUser}>Delete User</button>
                            <button type="submit" className="cta-blue">Save changes</button>
                        </div>

                    </form>



                </div>



            </div>
        </div>
    );
}
export default UpdateUser;
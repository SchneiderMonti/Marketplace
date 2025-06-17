import {Link, useNavigate } from 'react-router-dom'
import {createUser} from "../services/apiServices.js";
import {useEffect, useState} from "react";
import NavBar from "../components/NavBar";
import {useUser} from "./UserContext.jsx";
import {toast} from "react-toastify";


function RegisterUserPage() {
    const [newUserName, setNewUserName] = useState("");
    const [newUserSurname, setNewUserSurname] = useState("");
    const [newUserEmail, setNewUserEmail] = useState("");
    const [newUserHandle, setNewUserHandle] = useState("");
    const [newUserPassword, setNewUserPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { currentUser } = useUser();
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCreateUser = async (e) => {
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
            toast.success('User created');
            const createdUser = await createUser(newUser);
            console.log('User created:', createdUser);



        } catch (error) {
            setError(error.message);
            console.error('Create user error:', error.message);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Prevents the LoginPage to navigate the user (-1) when logged in
    useEffect(() => {
        if (currentUser) {
            navigate("/") // If the user is logged in = navigate to the homepage!
            console.log(currentUser)
        }
    }, [currentUser])

    if (isLoading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}
        <Link to={`/`}><button>Go back to Users!</button></Link>
    </div>


    return (
        <div className="Screen">
            <NavBar />
            <div className="register">
            <form onSubmit={handleCreateUser} className="register-edit-form">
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
                    <button type="submit" className="cta-blue">Register</button>
                    <Link to={`/`}> <button className="cta-red"> Cancel</button> </Link>
                </div>
            </form>
            </div>
        </div>
    )
}
export default RegisterUserPage;
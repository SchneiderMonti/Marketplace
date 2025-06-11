import {Link, useNavigate } from 'react-router-dom'
import {getCurrentUser, updateUser} from "../services/apiServices.js";
import {useState} from "react";
import NavBar from "../components/NavBar";
import {useUser} from "./UserContext.jsx";


function UpdateUser() {
    const [newUserName, setNewUserName] = useState("");
    const [newUserSurname, setNewUserSurname] = useState("");
    const [newUserEmail, setNewUserEmail] = useState("");
    const [newUserHandle, setNewUserHandle] = useState();
    const [newUserPassword, setNewUserPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { setCurrentUser } = useUser();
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
            const updatedUser = await updateUser(newUser);
            console.log('User updated:', updatedUser);
            const user = await getCurrentUser();
            setCurrentUser(user)

            navigate('/')


        } catch (error) {
            setError(error.message);
            console.error('Create user error:', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}
        <Link to={`/`}><button>Go back to Users!</button></Link>
    </div>


    return (
        <div className="Screen">
            <NavBar />
            <div className="register">
                <form onSubmit={handleCreateUser} className="register-edit-form">
                    <p>First Name:</p>
                    <input
                        type="text"
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        required
                    /> <p>Last Surname:</p>
                    <input
                        type="text"
                        value={newUserSurname}
                        onChange={(e) => setNewUserSurname(e.target.value)}
                        required
                    /> <p>Username:</p>
                    <input
                        type="text"
                        value={newUserHandle}
                        onChange={(e) => setNewUserHandle(e.target.value)}
                        required
                    /> <p>Email:</p>
                    <input
                        type="text"
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                    /> <p>Password:</p>
                    <input
                        type="password"
                        value={newUserPassword}
                        onChange={(e) => setNewUserPassword(e.target.value)}
                    /> <br />
                    <div className="Nav">
                        <button type="submit">Register</button>
                        <Link to={`/`}> <button className="Logout"> Cancel</button> </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default UpdateUser;
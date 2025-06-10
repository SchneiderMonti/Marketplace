import {useState} from 'react'
import {Link, Navigate, useNavigate} from 'react-router-dom'
import {login} from '../services/apiServices.js'
import NavBar from './NavBar'

function LoginPage () {
    const [email, setEmail] = useState('admin@admin.com')
    const [password, setPassword] = useState('admin')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    // Saving the current User

    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const data = await login(email, password);
            localStorage.setItem('token', data.token);
            navigate('/')
        } catch (error) {
            setError(error.message);
            console.error('Login error:', error.message);
        } finally {
            setIsLoading(false);

        }
    };

    if (isLoading) return <div className="loadingDiv">Loading users...</div>

    if (error) return <div className="errorDiv" style={{ color: 'red' }}>{error}
        <Link to={`/`}><button>Try again!</button></Link>
    </div>



    return (
        <div className="Screen">
            < NavBar />
            <div className="register">

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form onSubmit={handleLogin} className="register-edit-form">
                    <p>Email:</p>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                    />
                    <p>Password:</p>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required
                    />
                <br />
                <div className="Nav">
                    <button type="submit">Log in</button>
                    <Link to={`/`}><button className="Logout">Cancel</button></Link>
                </div>
            </form>
        </div>
        </div>
    )
}


export default LoginPage
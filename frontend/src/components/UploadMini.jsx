import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import NavBar from '../components/NavBar';
import {useUser} from "./UserContext.jsx";

function CreateMiniaturePage() {
    const [game, setGame] = useState('');
    const [title, setTitle] = useState('');
    const [pieces, setPieces] = useState('');
    const [assembled, setAssembled] = useState(false);
    const [colored, setColored] = useState(false);
    const [minicondi, setMinicondi] = useState('');
    const [price, setPrice] = useState('');
    const [isAuction, setIsAuction] = useState(false);
    const [description, setDescription] = useState('');
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();

    const navigate = useNavigate();

    const handleCreateMini = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('game', game);
            formData.append('title', title);
            formData.append('pieces', pieces);
            formData.append('assembled', assembled ? 1 : 0);
            formData.append('colored', colored ? 1 : 0);
            formData.append('minicondi', minicondi);
            formData.append('price', price);
            formData.append('isAuction', isAuction ? 1 : 0);
            formData.append('description', description);
            formData.append('userId', 1); // Replace with actual user ID if available

            for (let file of images) {
                formData.append('images', file);
            }

            const response = await fetch('http://localhost:3000/minis/add', {
                method: 'POST',
                credentials: 'include',
                body: formData
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Failed to create miniature');
            }

            const result = await response.json();
            console.log('Mini created:', result);
            navigate('/minis'); // or redirect to /minis or /my-minis
        } catch (error) {
            setError(error.message);
            console.error('Mini creation error:', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="loadingDiv">Creating miniature...</div>;

    if (error) return (
        <div className="errorDiv" style={{ color: 'red' }}>
            {error}
            <Link to={`/`}><button>Back to Home</button></Link>
        </div>
    );

    if (!currentUser) return <div> You need to be logged in to upload Miniatures!</div>

    return (
        <div className="Screen">
            <NavBar />
            <div className="register">
                <form onSubmit={handleCreateMini} className="register-edit-form" encType="multipart/form-data">
                    <p>Game:</p>
                    <input type="text" value={game} onChange={(e) => setGame(e.target.value)} required />

                    <p>Title:</p>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

                    <p>Number of Pieces:</p>
                    <input type="number" value={pieces} onChange={(e) => setPieces(e.target.value)} required />

                    <p>Assembled:</p>
                    <input type="checkbox" checked={assembled} onChange={(e) => setAssembled(e.target.checked)} />

                    <p>Colored:</p>
                    <input type="checkbox" checked={colored} onChange={(e) => setColored(e.target.checked)} />

                    <p>Condition:</p>
                    <input type="text" value={minicondi} onChange={(e) => setMinicondi(e.target.value)} />

                    <p>Price:</p>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />

                    <p>Is Auction:</p>
                    <input type="checkbox" checked={isAuction} onChange={(e) => setIsAuction(e.target.checked)} />

                    <p>Description:</p>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

                    <p>Upload Images:</p>
                    <input type="file" multiple accept="image/*" onChange={(e) => setImages(e.target.files)} />

                    <div className="Nav">
                        <button type="submit">Create Miniature</button>
                        <Link to={`/`}><button className="Logout">Cancel</button></Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateMiniaturePage;
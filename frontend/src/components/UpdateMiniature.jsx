import {Link, useNavigate, useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import NavBarLoggedIn from '../components/NavBarLoggedIn.jsx';
import { useUser } from './UserContext.jsx';
import {getMiniById, updateMini} from '../services/apiServices.js';

function UpdateMiniature() {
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
    const [cards, setCards] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();
    const { id } = useParams();



    const handleUpdateMini = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const miniData = {
                game, title, pieces, assembled, colored, minicondi, price, isAuction, description, cards
            };

            const result = await updateMini(id, miniData, images);
            console.log('Mini updated:', result);
            navigate(`/minis/sell`);
        } catch (error) {
            setError(error.message);
            console.error('Mini update error:', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        async function fetchMini() {
            try {
                const existing = await getMiniById(id);
                console.log(existing);

                // Set the form fields with fetched data:
                setGame(existing.game);
                setTitle(existing.title);
                setPieces(existing.pieces);
                setAssembled(existing.assembled);
                setColored(existing.colored);
                setMinicondi(existing.minicondi);
                setPrice(existing.price);
                setIsAuction(existing.isAuction);
                setDescription(existing.description);
                setCards(existing.cards);
                // You could also load images here if you want, depending how you handle images
            } catch (err) {
                setError('Failed to load miniature');
                console.error(err);
            }
        }
        void fetchMini();
    }, []);

    if (isLoading) return <div className="loadingDiv">Updating miniature...</div>;
    if (error) return (
        <div className="errorDiv" style={{ color: 'red' }}>
            {error}
            <Link to={`/`}><button>Back to Home</button></Link>
        </div>
    );
    if (!currentUser) return <div>Can't update other peoples Miniatures!</div>

    return (
        <div className="Screen">
            <NavBarLoggedIn />
            <div className="register">
                <form onSubmit={handleUpdateMini} className="register-edit-form" encType="multipart/form-data">
                    <p>Game:</p>
                    <input type="text" value={game ?? ''} onChange={(e) => setGame(e.target.value)} required />
                    <p>Title:</p>
                    <input type="text" value={title ?? ''} onChange={(e) => setTitle(e.target.value)} required />
                    <p>Number of Pieces:</p>
                    <input type="number" value={pieces ?? ''} onChange={(e) => setPieces(e.target.value)} required />
                    <p>Assembled:</p>
                    <input type="checkbox" checked={assembled ?? ''} onChange={(e) => setAssembled(e.target.checked)} />
                    <p>Colored:</p>
                    <input type="checkbox" checked={colored ?? ''} onChange={(e) => setColored(e.target.checked)} />
                    <p>Are Cards included?</p>
                    <input type="checkbox" checked={cards ?? ''} onChange={(e) => setCards(e.target.checked)} />
                    <p>Condition:</p>
                    <input type="text" value={minicondi ?? ''} onChange={(e) => setMinicondi(e.target.value)} />
                    <p>Price:</p>
                    <input type="number" value={price ?? ''} onChange={(e) => setPrice(e.target.value)} required />
                    <p>Is Auction:</p>
                    <input type="checkbox" checked={isAuction ?? ''} onChange={(e) => setIsAuction(e.target.checked)} />
                    <p>Description:</p>
                    <textarea value={description ?? ''} onChange={(e) => setDescription(e.target.value)} />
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

export default UpdateMiniature;
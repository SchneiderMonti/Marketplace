import { Link, useNavigate } from 'react-router-dom';
import {useEffect, useState} from 'react';
import NavBarLoggedIn from '../components/NavBarLoggedIn.jsx';
import { useUser } from './UserContext.jsx';
import { createMiniature } from '../services/apiServices.js';
import {toast} from "react-toastify";

function CreateMiniaturePage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { currentUser, loading } = useUser();
    const navigate = useNavigate();


    // This prevents the user from going to certain routes when not logged in redirecting to login
    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
            toast.error("You need to sign up first!");
        }
    }, [])

    const [formData, setFormData] = useState({
        game: '',
        title: '',
        pieces: '',
        assembled: false,
        colored: false,
        minicondi: '',
        price: '',
        isAuction: false,
        description: '',
        cards: false,
        images: []
    });

    const handleCreateMini = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const result = await createMiniature(formData, formData.images);
            console.log('Mini created:', result);
            navigate(`/minis/game/${formData.game}`);
            toast.success("Success! Your Mini is now on the Market!");
        } catch (error) {
            setError(error.message);
            console.error('Mini creation error:', error.message);
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Creating the form with steps starting with 1 - defined in the state definition
    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <p>Game:</p>
                        <select value={formData.game} onChange={(e) => setFormData({...formData, game: parseInt(e.target.value)})} required>
                            <option value="" disabled hidden>Select game</option>
                            <option value="0">Warhammer 40K</option>
                            <option value="1">Warhammer Age of Sigmar</option>
                            <option value="2">Warhammer The Old World</option>
                        </select>
                        <p>What Miniatures do you sell?</p>
                        <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                        <br />
                        <div className="Nav">
                            <button className="cta-blue" type="button" onClick={() => setStep(2)}>Next</button>
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <p>Number of Pieces:</p>
                        <input type="number" value={formData.pieces} onChange={(e) => setFormData({...formData, pieces: e.target.value})} required />

                        <p>Assembled:</p>
                        <input type="checkbox" checked={formData.assembled} onChange={(e) => setFormData({...formData, assembled: e.target.checked})} />

                        <p>Colored:</p>
                        <input type="checkbox" checked={formData.colored} onChange={(e) => setFormData({...formData, colored: e.target.checked})} />

                        <p>Are Cards included?</p>
                        <input type="checkbox" checked={formData.cards} onChange={(e) => setFormData({...formData, cards: e.target.checked})} />

                        <p>Condition:</p>
                        <select value={formData.minicondi} onChange={(e) => setFormData({...formData, minicondi: e.target.value})} required>
                            <option value="" disabled hidden>What do they look like?</option>
                            <option value="0">Bad</option>
                            <option value="1">Used</option>
                            <option value="2">Good</option>
                            <option value="3">Excellent</option>
                        </select>
                        <br />
                        <div className="Nav">
                            <button className="cta-red" type="button" onClick={() => setStep(1)}>Back</button>
                            <button className="cta-blue" type="button" onClick={() => setStep(3)}>Next</button>
                        </div>
                    </>
                );
            case 3:
                return (
                    <>
                        <p>What is the Price for the Miniature(s)?</p>
                        <input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />

                        <p>Is this an Auction?</p>
                        <input type="checkbox" checked={formData.isAuction} onChange={(e) => setFormData({...formData, isAuction: e.target.checked})} />
                        <br />
                        <div className="Nav">
                            <button className="cta-red" type="button" onClick={() => setStep(2)}>Back</button>
                            <button className="cta-blue" type="button" onClick={() => setStep(4)}>Next</button>
                        </div>
                    </>
                );
            case 4:
                return (
                    <>
                        <p>Upload Images:</p>
                        <input type="file" multiple accept="image/*" onChange={(e) => setFormData({...formData, images: Array.from(e.target.files)})} />
                        <br />
                        <div className="Nav">
                            <button className="cta-red" type="button" onClick={() => setStep(3)}>Back</button>
                            <button className="cta-blue" type="button" onClick={() => setStep(5)}>Next</button>
                        </div>
                    </>
                );
            case 5:
                return (
                    <>
                        <p>Description your Miniatures:</p>
                        <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                        <br />
                        <div className="Nav">
                            <button className="cta-red" type="button" onClick={() => setStep(3)}>Back</button>
                            <button className="cta-blue" type="button" onClick={handleCreateMini}>Create Miniature</button>
                        </div>
                    </>
                );
            default:
                return null;

        }
    };

    if (isLoading) return <div className="loadingDiv">Creating miniature...</div>;
    if (error) return (
        <div className="errorDiv" style={{ color: 'red' }}>
            {error}
            <Link to={`/`}><button>Back to Home</button></Link>
        </div>
    );


    return (
        <div className="Screen">
            <NavBarLoggedIn />
            <div className="register">
                <form onSubmit={handleCreateMini} className="register-edit-form" encType="multipart/form-data">
                    {renderStep()}
                </form>
            </div>
        </div>
    );
}

export default CreateMiniaturePage;
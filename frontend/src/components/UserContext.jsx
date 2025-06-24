import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser } from '../services/apiServices';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            const user = await getCurrentUser();
            setCurrentUser(user);
            setLoading(false);
        }
        void fetchUser();
    }, []);

    return (
        <UserContext.Provider value={{ currentUser, setCurrentUser, loading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);


// This component provides knowledge about the logged in user over the whole webpage
// The login defines the currentUser but context is still needed to access that state!
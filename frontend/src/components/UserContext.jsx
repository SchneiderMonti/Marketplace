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
            console.log(user);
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
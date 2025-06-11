// Prefix for the API route for usign it later on
// const API_BASE = 'https://lbmacher-10604.node.fhstp.cc/api';
import {Link} from "react-router-dom";

const API_BASE = 'http://localhost:3000'


export const login = async (email, password) => {
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include', // ✅ this is crucial!
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
    }

    return await response.json();
};

export const logout = async () => {
    await fetch(`${API_BASE}/logout`, {
        method: 'GET',
        credentials: 'include'
    });
};

export const getMinis = async () => {
    const response = await fetch(`${API_BASE}/minis`, {
        method: 'GET',
        credentials: 'include'

    })

    if (!response.ok) {
        throw new Error ('Failed to load the Miniatures!')
    }
    return await response.json();
}

export const createUser = async (newUser) => {
    const response = await fetch(`${API_BASE}/users/add`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create user');
    }

    return response.json();
}

export const getCurrentUser = async () => {
    const response = await fetch(`${API_BASE}/users/me`, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        return null; // not logged in (401 or 403)
    }

    const data = await response.json();
    return data.user;
}

export const getMinisByGame = async (id) => {
    const response = await fetch(`${API_BASE}/minis/game/${id}`, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        return null;
    }
    const data = await response.json();
    return data.minis;
}

export const getMiniById = async (id) => {
    const response = await fetch(`${API_BASE}/minis/${id}`, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        return null;
    }
    const data = await response.json();
    return data.minis;
}
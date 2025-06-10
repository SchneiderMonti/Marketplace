// Prefix for the API route for usign it later on
// const API_BASE = 'https://lbmacher-10604.node.fhstp.cc/api';
const API_BASE = 'http://localhost:3000'


export const login = async (email, password) => {
    //async function since it is accessed by DemoFrontend
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', // meta-data for the actual content in the body
        },
        body: JSON.stringify({ email, password }), // What is actually sent via this POST
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
    }

    return await response.json();
};

export const getMinis = async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/minis`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    })

    if (!response.ok) {
        throw new Error ('Failed to fetch users')
    }
    return await response.json();
}

export const createUser = async (newUser) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/users/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(newUser),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create user');
    }

    return response.json();
}
// Prefix for the API route for using it later on

// const API_BASE = 'https://cc241026-10678.node.fhstp.cc/api'
const API_BASE = 'http://localhost:3000/api'

// I don't work with JWT in HTTP Headers - only cookies!
// As you will see i often don't work with parameters here like (Id, UserId) since this is handles via the backend

export const login = async (email, password) => {
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
    }

    return await response.json();
};

export const logout = async () => {
    const response = await fetch(`${API_BASE}/logout`, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        throw new Error('Logout failed');
    }

    // Optional: if you want to use the message
    const data = await response.json();
    console.log(data.message);
};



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


// Very important function for User Context!
export const getCurrentUser = async () => {
    const response = await fetch(`${API_BASE}/users/me`, {
        method: 'GET',
        credentials: 'include'
    });

    if (!response.ok) {
        return null;
    }

    const data = await response.json();
    return data.user;
}

// Marketplace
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

//Mini Detail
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

//MySellList
export const getMyMinis = async () => {
    const response = await fetch(`${API_BASE}/minis/sell`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};

//UploadMiniatures
export const createMiniature = async (miniData, images) => {
    const formData = new FormData(); //Formdata is sent from the UploadMiniature.jsx

    formData.append('game', miniData.game);
    formData.append('title', miniData.title);
    formData.append('pieces', miniData.pieces);
    formData.append('assembled', miniData.assembled ? 1 : 0);
    formData.append('colored', miniData.colored ? 1 : 0);
    formData.append('includesCards', miniData.cards ? 1 : 0);
    formData.append('minicondi', miniData.minicondi);
    formData.append('price', miniData.price);
    formData.append('isAuction', miniData.isAuction ? 1 : 0);
    formData.append('description', miniData.description);

    // Appending the image files!
    for (let file of images) {
        formData.append('images', file);
    }

    const response = await fetch(`${API_BASE}/minis/add`, {
        method: 'POST',
        credentials: 'include',
        body: formData
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to create miniature');
    }

    return await response.json();
};


export const updateUser = async (updatedUser) => {
    const response = await fetch(`${API_BASE}/users/update`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUser)
    });
    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to update User!');
    }

    return await response.json();
};


export const placeBid = async (miniId, bidAmount) => {
    const response = await fetch(`${API_BASE}/minis/${miniId}/bid`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ bidAmount })   // <-- this is what backend expects
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to place your bid!');
    }

    return await response.json();
};



export const purchases = async () => {
    const response = await fetch(`${API_BASE}/minis/outRequest`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};


export const soldItems = async (cartItems) => {
    const response = await fetch(`${API_BASE}/minis/sold`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};


export const sendRequest = async (miniId, requestText) => {
    const response = await fetch(`${API_BASE}/minis/${miniId}/request`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ requestText })   // <-- pass requestText instead of bidAmount
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to send your request!');
    }

    return await response.json();
};

export const getRequest = async () => {
    const response = await fetch(`${API_BASE}/minis/request`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};


export const getBiddingHistory = async (miniId) => {
    const response = await fetch(`${API_BASE}/minis/${miniId}/history`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};

export const finalizePurchase = async (miniatureId, buyerId, finalPrice) => {
    const response = await fetch(`${API_BASE}/minis/purchase/finalize`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            miniatureId,
            buyerId,
            finalPrice
        }),
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
}

export const boughtItems = async () => {
    const response = await fetch(`${API_BASE}/minis/bought`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!response.ok) {
        const error = new Error('API request failed');
        error.status = response.status;
        try {
            const data = await response.json();
            error.message = data?.message || error.message;
        } catch (e) {
            // Fail silently if response is not JSON
        }
        throw error;
    }

    return await response.json();
};


export const deleteUser = async () => {
    const response = await fetch(`${API_BASE}/users/delete`, {
        method: 'DELETE',
        credentials: 'include'
    });

    if (!response.ok) {
        return null;
    }
    const data = await response.json();
    return data.minis;
}

export const deleteMini = async (miniId) => {
    const response = await fetch(`${API_BASE}/minis/${miniId}/delete`, {
        method: 'DELETE',
        credentials: 'include'
    });

    if (!response.ok) {
        return null;
    }
    const data = await response.json();
    return data.minis;
}

export const updateMini = async (id, miniData, images) => {
    const formData = new FormData();

    formData.append('game', miniData.game);
    formData.append('title', miniData.title);
    formData.append('pieces', miniData.pieces);
    formData.append('assembled', miniData.assembled ? 1 : 0);
    formData.append('colored', miniData.colored ? 1 : 0);
    formData.append('includesCards', miniData.cards ? 1 : 0);
    formData.append('minicondi', miniData.minicondi);
    formData.append('price', miniData.price);
    formData.append('isAuction', miniData.isAuction ? 1 : 0);
    formData.append('description', miniData.description);

    for (let file of images) {
        formData.append("images", file);
    }

    const response = await fetch(`${API_BASE}/minis/${id}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to update miniature');
    }

    return await response.json();
};


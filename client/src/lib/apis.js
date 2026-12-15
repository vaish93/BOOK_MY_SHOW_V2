import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

const authConfig = () => {
    const token = localStorage.getItem('token');
    if (!token || token === 'null' || token === 'undefined') {
        if (token) localStorage.removeItem('token');
        return { headers: {} };
    }
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const createBooking = async (booking) => {
    const res = await axios.post(`${BASE_URL}/bookings`, booking, authConfig());
    return res.data;
};

export const createPayment = async (bookingId) => {
    const res = await axios.post(`${BASE_URL}/payments`, { bookingId, method: 'stripe' }, authConfig());
    return res.data;
};

export const fetchPaymentStatus = async (sessionId) => {
    const res = await axios.get(`${BASE_URL}/payments/session-status`, {
        params: { session_id: sessionId },
        ...authConfig(),
    });
    return res.data;
};

export const fetchMovieScreenings = async (movieId) => {
    const res = await axios.get(`${BASE_URL}/screening/${encodeURIComponent(movieId)}`,
    authConfig());
    return res.data;
};

export const fetchTheatreDetails = async (id) => {
    const res = await axios.get(`${BASE_URL}/theatres/${encodeURIComponent(id)}`, authConfig());
    return res.data;
};

export const fetchTheatres = async () => {
    const res = await axios.get(`${BASE_URL}/theatres`, authConfig());
    return res.data;
};

export const createTheatre = async (theatre) => {
    const res = await axios.post(`${BASE_URL}/theatres`, theatre, authConfig());
    return res.data;
};

export const fetchMovieDetails = async (id) => {
    const res = await axios.get(`${BASE_URL}/movies/${encodeURIComponent(id)}`);
    return res.data;
};

export const fetchMovies = async () => {
            const res = await axios.get(`${BASE_URL}/movies`);
            return res.data;
}

export const createScreening = async (screening) => {
    const res = await axios.post(`${BASE_URL}/screenings`, screening, authConfig());
    return res.data;
};

export const registerUser = async (newUser)=>{
    const res = await axios.post(`${BASE_URL}/register` , newUser);
    return res.data;
    
}

export const loginUser = async (userCreds) => {
    const res = await axios.post(`${BASE_URL}/login` , userCreds);
    return res.data;
}

export const requestPasswordReset = async (email) => {
    const res = await axios.post(`${BASE_URL}/forgot-password`, { email });
    return res.data;
};

export const resetPassword = async ({ password, token }) => {
    const res = await axios.post(`${BASE_URL}/reset-password`, { password, token });
    return res.data;
};

export const fetchProfile = async () => {
    const res = await axios.get(`${BASE_URL}/profile`, authConfig());
    return res.data;
}

export const sendChatMessage = async (messages) => {
    const res = await axios.post(`${BASE_URL}/chat`, { messages });

    return {
        payload: res.data.data,
        message: res.data.message
    };
};

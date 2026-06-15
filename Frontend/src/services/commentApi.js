import axios from "axios";

const BASE_URL =
"http://localhost:3000/comments";

export const getComments =
async (ticketId) => {

    const response =
    await axios.get(
        `${BASE_URL}/ticket/${ticketId}`
    );

    return response.data;
};

export const addComment =
async (data) => {

    const response =
    await axios.post(
        `${BASE_URL}/add`,
        data
    );

    return response.data;
};
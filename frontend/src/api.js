import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || __AMPLIFY_API_URL__ || 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_BASE_URL,
});

export const generateTopics = async () => {
    const response = await api.post('/generate-topics', {});
    return response.data; // Expected { topics: [...] }
};

export const generateScripts = async (topic) => {
    const response = await api.post('/generate-scripts', { topic });
    return response.data; // Expected { scripts: [...] }
};

export const generateClipPrompts = async (script) => {
    const response = await api.post('/generate-clip-prompts', { script });
    return response.data; // Expected { clips: [...] }
};

import api from './api';

export const languageService = {
    getLanguages: async () => {
        try {
            const response = await api.get('/languages');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch languages:', error);
            throw error;
        }
    },
};

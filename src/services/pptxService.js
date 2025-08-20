import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const convertToPptx = async (slides) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/convert`, {
      slides: slides
    });
    
    return response.data;
  } catch (error) {
    console.error('PPTX conversion error:', error);
    throw new Error(error.response?.data?.error || 'Failed to convert to PPTX');
  }
};

export const parseHtml = async (html) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/parse-html`, {
      html: html
    });
    
    return response.data.slides;
  } catch (error) {
    console.error('HTML parsing error:', error);
    throw new Error(error.response?.data?.error || 'Failed to parse HTML');
  }
};

export const checkApiHealth = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  } catch (error) {
    console.error('API health check failed:', error);
    return null;
  }
};

import axios from "axios";

const API_BASE_URL = "https://hacker-news.firebaseio.com/v0";

// Recupera gli ID delle ultime notizie
export const getNewsIds = async () => {
  const response = await axios.get(
    `${API_BASE_URL}/newstories.json`
  );

  return response.data;
};

// Recupera i dettagli di una singola notizia
export const getNewsById = async (id) => {
  const response = await axios.get(
    `${API_BASE_URL}/item/${id}.json`
  );

  return response.data;
};
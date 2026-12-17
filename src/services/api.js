import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3/";
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

const api = async (endPoint, params = {}, signal) => {
  const response = await axios.get(`${BASE_URL}${endPoint}`, {
    params: {
      ...params,
      x_cg_demo_api_key: API_KEY,
    },
    signal,
  });

  return response.data;
};

export { api };

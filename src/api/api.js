import axios from "axios";

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
  baseURL: allowedDomain,
});

api.interceptors.request.use(
  (config) => {
    try {
      const url = new URL(config.url, config.baseURL);

      if (url.origin !== allowedDomain) {
        throw new Error("Request blocked: unapproved domain");
      }

      return config;
    } catch (error) {
      console.error(error.message);
      return Promise.reject(error);
    }
  },
  (error) => {
    console.error(error.message);
    return Promise.reject(error);
  }
);

export default api;

import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:8080/api",
});

// Attach token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,

  (error) => {
    console.error("API Error:", {
      status: error.response?.status,
      data: error.response?.data,
      url: error.config?.url,
    });

    // IMPORTANT:
    // Do NOT redirect here.
    //
    // Individual pages should decide what to do with
    // 401/400 errors.
    
    return Promise.reject(error);
  }
);

export default api;
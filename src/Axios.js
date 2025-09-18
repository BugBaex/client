import axios from "axios";

// Raw base from env or fallback
const rawBase = import.meta.env.VITE_BACKEND_URL || "http://localhost:5001";
// Ensure no trailing slash repetition
const normalizedBase = rawBase.replace(/\/+$/, "");
const apiBase = `${normalizedBase}/api/v1`;

const Axios = axios.create({
  baseURL: apiBase,
});

// Optional debug logging (disable in production builds if needed)
if (import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.log("Environment VITE_BACKEND_URL:", import.meta.env.VITE_BACKEND_URL);
  // eslint-disable-next-line no-console
  console.log("Final Axios baseURL:", apiBase);
}

export default Axios;
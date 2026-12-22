// Address of the Express API. Set VITE_API_URL at build time to use another server.
const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://habit-tracker-server-nywv.onrender.com"
).replace(/\/+$/, "");

export default API_URL;

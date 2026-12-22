// Address of the Express API. Set VITE_API_URL at build time to use another server.
const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://habit-tracker-server-three.vercel.app"
).replace(/\/+$/, "");

export default API_URL;

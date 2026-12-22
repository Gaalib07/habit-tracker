// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2w_xLnoNud5G36YCtsAlUuc_sMLd_V8Y",
  authDomain: "habit-tracker-21961.firebaseapp.com",
  projectId: "habit-tracker-21961",
  storageBucket: "habit-tracker-21961.firebasestorage.app",
  messagingSenderId: "733700820328",
  appId: "1:733700820328:web:8d0b4c52f43609a9a19add"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
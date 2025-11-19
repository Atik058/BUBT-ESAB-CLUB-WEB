// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDWcYN5toaq0YaybJ5jwbPswJxc0dZ8B5E",
  authDomain: "esab-club-web.firebaseapp.com",
  projectId: "esab-club-web",
  storageBucket: "esab-club-web.firebasestorage.app",
  messagingSenderId: "852498769872",
  appId: "1:852498769872:web:937763ff3de7ef210a7bd5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;

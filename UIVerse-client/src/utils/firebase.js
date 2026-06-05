
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "uiverse-e16ec.firebaseapp.com",
  projectId: "uiverse-e16ec",
  storageBucket: "uiverse-e16ec.firebasestorage.app",
  messagingSenderId: "535155857118",
  appId: "1:535155857118:web:fb2cba863dcf8ae381544f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth()
const provider = new GoogleAuthProvider();

export {auth, provider}
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "multi-agent1707.firebaseapp.com",
  projectId: "multi-agent1707",
  storageBucket: "multi-agent1707.firebasestorage.app",
  messagingSenderId: "54821231071",
  appId: "1:54821231071:web:8fab1ed6a50e6aa2db0c6a",
  measurementId: "G-D0TE4VR9NM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider()
// const analytics = getAnalytics(app);
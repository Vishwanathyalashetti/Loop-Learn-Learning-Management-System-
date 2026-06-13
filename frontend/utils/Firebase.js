import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "loop-learn-88bda.firebaseapp.com",
  projectId: "loop-learn-88bda",
  storageBucket: "loop-learn-88bda.appspot.com",
  messagingSenderId: "284687716194",
  appId: "1:284687716194:web:587bd94f0f4954e8d1263b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()
export {auth,provider}
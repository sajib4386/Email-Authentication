// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAYdctCPt2SjQi_UrtL5Bh6M6PZChgVuQ0",
  authDomain: "email-authentication-b6cb6.firebaseapp.com",
  projectId: "email-authentication-b6cb6",
  storageBucket: "email-authentication-b6cb6.firebasestorage.app",
  messagingSenderId: "181523489067",
  appId: "1:181523489067:web:d21332aa5139298e17656e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
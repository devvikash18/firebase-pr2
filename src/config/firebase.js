// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBvaJ_ulvN9NUpRyBA-dd2ZZYaW_I_FKrw",
  authDomain: "fir-2-d9af1.firebaseapp.com",
  projectId: "fir-2-d9af1",
  storageBucket: "fir-2-d9af1.firebasestorage.app",
  messagingSenderId: "934782129900",
  appId: "1:934782129900:web:2e35dda6041b80fec977c9",
  measurementId: "G-7RRYQRZ5TR"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig)

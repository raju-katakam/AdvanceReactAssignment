// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAP7rEXC1tTOa3aa6_eNtB4vGQuGtagT7k",
  authDomain: "janempmgmt.firebaseapp.com",
  projectId: "janempmgmt",
  storageBucket: "janempmgmt.firebasestorage.app",
  messagingSenderId: "763274439070",
  appId: "1:763274439070:web:876af17e677db5ac844e8f",
  measurementId: "G-TN7GDVPZ9X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getFirestore(app)

export default db;
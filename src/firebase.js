// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Your config
const firebaseConfig = {
  apiKey: "AIzaSyAWcR5UtgVSgkVfaRhaN94wRjzzqM0qEvQ",
  authDomain: "calorietracker-11006.firebaseapp.com",
  projectId: "calorietracker-11006",
  storageBucket: "calorietracker-11006.firebasestorage.app",
  messagingSenderId: "522764720917",
  appId: "1:522764720917:web:251856695b804c5fe6671c",
  measurementId: "G-YDS1FBB0JG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 👉 Use Firestore instead of analytics
const db = getFirestore(app);

export { app,db };

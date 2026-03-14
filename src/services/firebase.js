
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBStBxe_G2GoiSpvwbRV9YB6qAQuwK7IO8",
  authDomain: "diet-project-d8568.firebaseapp.com",
  projectId: "diet-project-d8568",
  storageBucket: "diet-project-d8568.firebasestorage.app",
  messagingSenderId: "780920226794",
  appId: "1:780920226794:web:f86befb6789285b40c6893"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// 🔹 Initialize Firestore
const db = getFirestore(app);
// 🔹 Initialize Firebase Auth
const auth = getAuth(app);

// 🔹 EXPORT db (THIS IS IMPORTANT)
export { db, auth };
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCUDjupSZXFy3bw7rQ5yDH9abb2fAJRX7Y",
  authDomain: "pamantiak.firebaseapp.com",
  projectId: "pamantiak",
  storageBucket: "pamantiak.firebasestorage.app",
  messagingSenderId: "755624193745",
  appId: "1:755624193745:web:98ed0bcaedde8cc4009ff0",
  measurementId: "G-RDNN7V4C1W"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, db, storage };

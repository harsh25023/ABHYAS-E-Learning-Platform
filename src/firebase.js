import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBr4PsGh1PU29qRRey0fUHs1jBk763VNpE",
  authDomain: "abhyas-a1899.firebaseapp.com",
  projectId: "abhyas-a1899",
  storageBucket: "abhyas-a1899.firebasestorage.app",
  messagingSenderId: "152858979239",
  appId: "1:152858979239:web:82de957790a9fe70382482",
  measurementId: "G-0BMW6YXBC4"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const storage = getStorage();
export const db = getFirestore();

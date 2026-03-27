import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1mtyoT8RPWBfbihPC-kdLqxzaoOFQ0OQ",
  authDomain: "infolog-2092f.firebaseapp.com",
  projectId: "infolog-2092f",
  storageBucket: "infolog-2092f.firebasestorage.app",
  messagingSenderId: "41237334259",
  appId: "1:41237334259:web:16df88ddca62a722d80f86",
  measurementId: "G-6DS6P042K0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Export authentication methods
export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};

export default app;

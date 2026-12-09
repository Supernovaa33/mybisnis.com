import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-storage.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyC--rcPslAqcv4mJ_zN53U28ldhNnvkWk8",
  authDomain: "penujaktour.firebaseapp.com",
  projectId: "penujaktour",
  storageBucket: "penujaktour.firebasestorage.app",
  messagingSenderId: "463648638447",
  appId: "1:463648638447:web:f65cfa902b95438daf221a",
  measurementId: "G-TLE7KYFPXH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export Firebase Services
export { app, auth, db, storage, firebaseConfig };

// Check Firebase Configuration
export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
  );
}

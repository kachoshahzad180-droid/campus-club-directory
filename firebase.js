
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBrchZ-YWXynbOG9A-8eXKT-klBWQphPdE",
    authDomain: "campus-club-directory.firebaseapp.com",
    projectId: "campus-club-directory",
    storageBucket: "campus-club-directory.firebasestorage.app",
    messagingSenderId: "698147503757",
    appId: "1:698147503757:web:413b924946b55030e1acc4",
    measurementId: "G-LZ6BYY80JC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

console.log("Firebase Connected Successfully!");

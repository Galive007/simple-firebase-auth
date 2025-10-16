// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBQBLCHw4CqhR9TabbXL_VFaE9jnqvBaQ4",
    authDomain: "simple-firebase-auth-7023a.firebaseapp.com",
    projectId: "simple-firebase-auth-7023a",
    storageBucket: "simple-firebase-auth-7023a.firebasestorage.app",
    messagingSenderId: "1022896761339",
    appId: "1:1022896761339:web:33236e5777be376439c35e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
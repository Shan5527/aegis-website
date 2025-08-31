// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "aegis-ed-tech-landing-page",
  "appId": "1:950537732402:web:1cc48ef37e71390729572b",
  "storageBucket": "aegis-ed-tech-landing-page.firebasestorage.app",
  "apiKey": "AIzaSyDQn5fTqvpor29ReIiACO4svB7bEW2SHCM",
  "authDomain": "aegis-ed-tech-landing-page.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "950537732402"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };

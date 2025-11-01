import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCCkOXAu8XGIaIjzUKk8ARPnINNDZQMEck",
  authDomain: "my-dash-bored.firebaseapp.com",
  projectId: "my-dash-bored",
  storageBucket: "my-dash-bored.firebasestorage.app",
  messagingSenderId: "771338771644",
  appId: "1:771338771644:web:e68d9dedc2eedbcd8784b9",
  measurementId: "G-SWGG8DGS6R"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
 
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkPS-4oqPfd4zUNO-v9VASVny-BOLvsUg",
  authDomain: "evaluacion-firebase-rodrigo.firebaseapp.com",
  projectId: "evaluacion-firebase-rodrigo",
  storageBucket: "evaluacion-firebase-rodrigo.firebasestorage.app",
  messagingSenderId: "711047590747",
  appId: "1:711047590747:web:e7a46ab542d9ba274c207e"
};
 
const app = initializeApp(firebaseConfig);
 
const auth = getAuth(app);
const db = getFirestore(app);
 
export { auth, db };

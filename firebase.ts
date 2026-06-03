
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDvoDu-ChTToUlebWmSo1gMRS20TW6egY4",
  authDomain: "blood-group-81fed.firebaseapp.com",
  projectId: "blood-group-81fed",
  storageBucket: "blood-group-81fed.firebasestorage.app",
  messagingSenderId: "16065366901",
  appId: "1:16065366901:web:53ed7f46002e8f7b0fe13c",
  measurementId: "G-RM3EVMDK1M"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

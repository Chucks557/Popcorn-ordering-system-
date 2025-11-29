import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

// REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
apiKey: "AIzaSyCJMB-JcR3BF2SRjTnnbf1KH7mLUQg2Zug",
  authDomain: "popcorn-system.firebaseapp.com",
  projectId: "popcorn-system",
  storageBucket: "popcorn-system.firebasestorage.app",
  messagingSenderId: "482686155016",
  appId: "1:482686155016:web:0c8b70cdd92aaa08cf94bd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
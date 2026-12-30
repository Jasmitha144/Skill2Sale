import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBT6zMI96L8TmRxGUHKHOYfPwfmEGv027M",
  authDomain: "skill2sale.firebaseapp.com",
  projectId: "skill2sale",
  storageBucket: "skill2sale.firebasestorage.app",
  messagingSenderId: "833113115607",
  appId: "1:833113115607:web:f8663b808d1681c57b9992",
  measurementId: "G-MHR4CLW4YY"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
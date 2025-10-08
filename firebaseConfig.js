import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCR0x-NnrWURvg8v-cW8V3zIIetgolzYYo",
  authDomain: "shopez-8cb70.firebaseapp.com",
  projectId: "shopez-8cb70",
  storageBucket: "shopez-8cb70.firebasestorage.app",
  messagingSenderId: "130474675763",
  appId: "1:130474675763:web:97c8eb469c044aec709d46",
  measurementId: "G-DNKVZKCS2C"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

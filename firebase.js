import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIRE_BASE_API,
  authDomain: "hitam-vidhya.firebaseapp.com",
  databaseURL: "https://hitam-vidhya-default-rtdb.firebaseio.com",
  projectId: "hitam-vidhya",
  storageBucket: "hitam-vidhya.firebasestorage.app",
  messagingSenderId: "874555013886",
  appId: "1:874555013886:web:3124aaff519b8bb24203af",
  measurementId: "G-GS2ZFH78JQ"
};

const app = initializeApp(firebaseConfig);


export const db = getDatabase(app);
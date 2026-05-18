import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set, onValue } from "firebase/database";

// 🔹 Replace these values with your Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyDvzQigdNfA4S6YMT3-YHvTVaHSQ1z0VfU",
  authDomain: "sarthak1proj.firebaseapp.com",
  databaseURL: "https://sarthak1proj-default-rtdb.firebaseio.com",
  projectId: "sarthak1proj",
  storageBucket: "sarthak1proj.firebasestorage.app",
  messagingSenderId: "898885406584",
  appId: "1:898885406584:web:e43fb41822cf1571ba828d"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, push, set, onValue };

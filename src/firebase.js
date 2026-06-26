import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCs0SOfbhJb5m-jv8J8trVqenCrK0MbW5I",
  authDomain: "smartseva-ai-70fc9.firebaseapp.com",
  databaseURL: "https://smartseva-ai-70fc9-default-rtdb.firebaseio.com",
  projectId: "smartseva-ai-70fc9",
  storageBucket: "smartseva-ai-70fc9.firebasestorage.app",
  messagingSenderId: "853203774541",
  appId: "1:853203774541:web:f8beb98ee8bb3c8df90004",
  measurementId: "G-KDWNNWS57H",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
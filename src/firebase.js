import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDhnV2G-IUyvHbha_JdCjpEp9ulDf5NQC8",
    authDomain: "todos-f8417.firebaseapp.com",
    projectId: "todos-f8417",
    storageBucket: "todos-f8417.firebasestorage.app",
    messagingSenderId: "72826455136",
    appId: "1:72826455136:web:f215aa9c2095a1dd74ef05",
    databaseURL:
        "https://todos-f8417-default-rtdb.europe-west1.firebasedatabase.app/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

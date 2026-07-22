// Firebase 設定（seitokaohp）
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCs4NOwDJk-9elvOXShr2eUCteGluu-0XY",
  authDomain: "seitokaohp.firebaseapp.com",
  projectId: "seitokaohp",
  storageBucket: "seitokaohp.firebasestorage.app",
  messagingSenderId: "762576829590",
  appId: "1:762576829590:web:5cf0ffc6a9c6c4b795d6b7"
};

// Firebase 初期化
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
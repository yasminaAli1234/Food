// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // **أضف هذا السطر لاستيراد getAuth**
// import { getAnalytics } from "firebase/analytics"; // يمكنك إبقاء هذا السطر إذا كنت تستخدم التحليلات

// بيانات مشروعك من Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDW7PrfJhb29AVuuxuNzws4mSAwE25iD9k", // تأكد من أن هذا المفتاح صحيح
  authDomain: "reactregister-fa903.firebaseapp.com",
  projectId: "reactregister-fa903",
  storageBucket: "reactregister-fa903.appspot.com",
  messagingSenderId: "399737404366",
  appId: "1:399737404366:web:37bbf3ff5959dcc8be899f",
  // measurementId: "G-F2E8GWRT55" // أضف هذا إذا كنت تستخدم التحليلات
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // **أضف هذا السطر لتجهيز وتصدير 'auth'**

// إذا كنت تستخدم التحليلات وتريد تصديرها:
// export const analytics = getAnalytics(app);

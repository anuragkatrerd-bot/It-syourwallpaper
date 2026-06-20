import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCsHMTt53ZMzLSN1qp8z_SrYvSkV4Ul3O4",
  authDomain: "it-syourwallpaper.firebaseapp.com",
  projectId: "it-syourwallpaper",
  storageBucket: "it-syourwallpaper.firebasestorage.app",
  messagingSenderId: "799881360754",
  appId: "1:799881360754:web:e6229e0799502e489e99eb",
  measurementId: "G-19KRW45E7R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services (analytics is client-only)
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

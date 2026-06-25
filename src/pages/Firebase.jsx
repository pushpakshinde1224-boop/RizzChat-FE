// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_MAWl7nHfZ2odTPldZe_jTC7BC2xPfao",
  authDomain: "auth-24-12-2005.firebaseapp.com",
  projectId: "auth-24-12-2005",
  storageBucket: "auth-24-12-2005.firebasestorage.app",
  messagingSenderId: "887736538940",
  appId: "1:887736538940:web:3457c2922f966283d37039",
  measurementId: "G-SLW1JV2V34"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
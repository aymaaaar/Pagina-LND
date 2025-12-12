// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref, onValue, push, set } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApuRjPrK0PzKsRcRRxAV_tASJfcT2K-ts",
  authDomain: "pagina-lnd.firebaseapp.com",
  databaseURL: "https://pagina-lnd-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "pagina-lnd",
  storageBucket: "pagina-lnd.firebasestorage.app",
  messagingSenderId: "545761725156",
  appId: "1:545761725156:web:87fd0f4cdd854bb6643af1"
};

// Initialize Firebase
initializeApp(firebaseConfig);

export default { getDatabase, ref, onValue, push, set };

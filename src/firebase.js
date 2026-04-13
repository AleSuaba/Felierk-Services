import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBYEUvQqVIEziRyJexIOautLmTkvyf6SKU",
  authDomain: "felierk-services-badf9.firebaseapp.com",
  projectId: "felierk-services-badf9",
  storageBucket: "felierk-services-badf9.firebasestorage.app",
  messagingSenderId: "1007040657455",
  appId: "1:1007040657455:web:e278b13335e7ba258c2eda",
  measurementId: "G-Q4YN995Z67"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
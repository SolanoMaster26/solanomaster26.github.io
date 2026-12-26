import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Datos publicos de la app web. La proteccion la dan las reglas de Firestore.
const firebaseConfig = {
  apiKey: "AIzaSyA7Td8ycgGV9XO88xME2O21CndDZRKKzS4",
  authDomain: "blog-solano.firebaseapp.com",
  projectId: "blog-solano",
  storageBucket: "blog-solano.firebasestorage.app",
  messagingSenderId: "640468014180",
  appId: "1:640468014180:web:7b28356a1ddc7a3b937b71",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

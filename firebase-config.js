// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjYvG9VVRk7_2UGNCaSq7TnklvaVwGss4",
  authDomain: "campus-student.firebaseapp.com",
  projectId: "campus-student",
  storageBucket: "campus-student.firebasestorage.app",
  messagingSenderId: "676293165400",
  appId: "1:676293165400:web:68a6544ee3c3e31a2a252d"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Make Firebase available globally
window.firebase = firebase;
window.db = db;
window.auth = auth;

// Firebase functions for easy access
window.addDoc = firebase.firestore.addDoc;
window.collection = firebase.firestore.collection;
window.serverTimestamp = firebase.firestore.FieldValue.serverTimestamp;

console.log('Firebase initialized successfully');
// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDtPsGPWRwDG_Nngu7vVZ7LnLPT1MIFQm4",
  authDomain: "mini-social-4db83.firebaseapp.com",
  projectId: "mini-social-4db83",
  storageBucket: "mini-social-4db83.firebasestorage.app",
  messagingSenderId: "961763368254",
  appId: "1:961763368254:web:ad7c1aae6351b0d278a06f",
  measurementId: "G-03Y80KMHS8"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore Database
const db = firebase.firestore();
// Firebase config copied from your console
const firebaseConfig = {
  apiKey: "AIzaSyCQl_jF7mTFIY3iu5qjcNqpQjdoUBbsSuM",
  authDomain: "student-teacher-appointm-fd309.firebaseapp.com",
  projectId: "student-teacher-appointm-fd309",
  storageBucket: "student-teacher-appointm-fd309.firebasestorage.app",
  messagingSenderId: "276029893116",
  appId: "1:276029893116:web:783bb142415d81cd426a79"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore and Auth
const db = firebase.firestore();
const auth = firebase.auth();
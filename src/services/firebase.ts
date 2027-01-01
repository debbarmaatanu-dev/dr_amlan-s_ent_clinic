// Import the functions you need from the SDKs you need
import {initializeApp} from 'firebase/app';
import {getAuth, inMemoryPersistence, setPersistence} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Keep the Firebase session in memory only. It is used once at admin
// sign-in and then dropped; the admin session lives in httpOnly cookies.
setPersistence(auth, inMemoryPersistence).catch(error => {
  // Silent fail for auth persistence - not critical
  if (import.meta.env.DEV) {
    console.error('Auth persistence failed:', error);
  }
});

export {auth};

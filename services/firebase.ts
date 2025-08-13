import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

// Start with a mock auth object. It will be replaced if initialization succeeds.
let auth: firebase.auth.Auth = {} as firebase.auth.Auth;

// Check if all required environment variables are set before attempting to initialize
const configIsValid = Object.values(firebaseConfig).every(value => !!value);

if (configIsValid) {
    try {
        // Initialize Firebase only once
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        auth = firebase.auth();
    } catch (error) {
        console.error("Firebase initialization failed despite valid-looking config:", error);
        // Keep auth as a mock object if initialization fails unexpectedly.
    }
} else {
    console.warn(
        "Firebase configuration is missing. The app will run in offline/unauthenticated mode. " +
        "Please provide all FIREBASE_* environment variables in your environment to enable authentication."
    );
}

export { auth };

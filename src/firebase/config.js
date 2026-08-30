import { getApp, getApps, initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ??
    "AIzaSyCf-6E7rHmUMJHf4f-64Qx1jCdOil2JEJU",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ??
    "me-and-myself-25f6d.firebaseapp.com",
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "me-and-myself-25f6d",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ??
    "me-and-myself-25f6d.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "546816434598",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ??
    "1:546816434598:web:a523b1286b039f98d3af67",
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? "G-CXHYNVG8KE",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export { firebaseConfig };
export default app;

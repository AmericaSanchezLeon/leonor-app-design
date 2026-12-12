import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

// Firebase's web apiKey is a public identifier (it names the project, it
// doesn't authenticate access — real access control lives in Firebase's
// security rules), so this is safe to commit as-is.
const firebaseConfig = {
  apiKey: "AIzaSyBBeC3Pm13-ZRFWx81SdvPNMKvlymgHDqg",
  authDomain: "leonorapp-uam.firebaseapp.com",
  projectId: "leonorapp-uam",
  storageBucket: "leonorapp-uam.firebasestorage.app",
  messagingSenderId: "1079184417108",
  appId: "1:1079184417108:web:06d5a8e1db8865af3868c1",
  measurementId: "G-WNT16GH7LV",
};

export const firebaseApp = initializeApp(firebaseConfig);

let analyticsPromise: Promise<Analytics | null> | null = null;

/**
 * Analytics needs a real browser (indexedDB, cookies, etc.), which this
 * app's server-rendered pass doesn't have — `isSupported()` is the
 * SDK's own check for that, so this is safe to call from either side.
 */
export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (!analyticsPromise) {
    analyticsPromise = isSupported().then((supported) =>
      supported ? getAnalytics(firebaseApp) : null,
    );
  }
  return analyticsPromise;
}

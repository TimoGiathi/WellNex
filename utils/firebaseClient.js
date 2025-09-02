import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyC-S2L_xl4TiG9EaicZhXTpUrHQn6bxtfU",
  authDomain: "wellnex-59aa2.firebaseapp.com",
  projectId: "wellnex-59aa2",
  messagingSenderId: "wellnex-59aa2",
  appId:
    "BG15GpYFF2hENJRPBMGnQNvlKi5B37gBiF142KKfeUlZcalU7O80aIjjkCb48a-bLVSkfXwq1o5qXUIo8ox6a4A",
  measurementId: "wellnex-59aa2",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const messaging =
  typeof window !== "undefined" && "serviceWorker" in navigator
    ? getMessaging(firebaseApp)
    : null;

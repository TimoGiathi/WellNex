import "../styles/globals.css";
import { useEffect } from "react";
import { supabase } from "../utils/supabaseClient";
import { firebaseApp } from "../utils/firebaseClient";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // PWA install prompt, Firebase init, etc.
  }, []);
  return (
    <>
      <Component {...pageProps} />
      <ToastContainer />
    </>
  );
}
export default MyApp;

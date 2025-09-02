import { useState } from "react";
import { auth } from "../utils/firebaseClient";
import { supabase } from "../utils/supabaseClient";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGoogleSignIn() {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      // Store user profile in Supabase
      await supabase.from("users").upsert({
        firebase_uid: user.uid,
        email: user.email,
        name: user.displayName,
      });
      setError("");
      alert("Signed in!");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  async function handleEmailAuth(e) {
    e.preventDefault();
    setLoading(true);
    try {
      let user;
      try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        user = res.user;
      } catch {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        user = res.user;
      }
      await supabase.from("users").upsert({
        firebase_uid: user.uid,
        email: user.email,
        name: user.displayName || "",
      });
      setError("");
      alert("Signed in!");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700 text-white">
      <h2 className="futuristic-heading mb-8">Sign In / Sign Up</h2>
      <div className="glass-card p-10 text-white w-full max-w-md flex flex-col items-center">
        <button
          className="neon-btn w-full mb-6 py-3 text-lg"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          Sign in with Google
        </button>
        <form onSubmit={handleEmailAuth} className="w-full">
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-3 px-4 py-3 rounded-xl border border-blue-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 px-4 py-3 rounded-xl border border-purple-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="neon-btn w-full py-3 text-lg" disabled={loading}>
            Sign in / Sign up
          </button>
        </form>
        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      </div>
    </div>
  );
}

import { useState } from "react";
import IntaSendButton from "../components/IntaSendButton";

export default function Payment() {
  const [isPremium, setIsPremium] = useState(false);
  function handlePremiumUnlock() {
    setIsPremium(true);
    alert("Premium unlocked!");
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700 text-white">
      <h2 className="text-3xl font-bold mb-4">Go Premium</h2>
      <div className="bg-white rounded-xl shadow-lg p-8 text-black w-full max-w-md">
        <p className="mb-4">Unlock advanced features for KES 280.</p>
        <IntaSendButton
          amount={280}
          currency="KES"
          onSuccess={handlePremiumUnlock}
        />
        <p className="mt-4 text-xs text-gray-600">Powered by IntaSend</p>
        {isPremium && <p className="mt-4 text-green-600">Premium unlocked!</p>}
      </div>
    </div>
  );
}

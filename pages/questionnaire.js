import { useState } from "react";
import { supabase } from "../utils/supabaseClient";
import { auth } from "../utils/firebaseClient";

export default function Questionnaire() {
  const [age, setAge] = useState("");
  const [bmi, setBmi] = useState("");
  const [diet, setDiet] = useState("");
  const [physical, setPhysical] = useState("");
  const [smokingAlcohol, setSmokingAlcohol] = useState("");
  const [familyHistory, setFamilyHistory] = useState("");
  const [score, setScore] = useState(null);
  const [riskLevel, setRiskLevel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function calculateRisk() {
    let s = 0;
    if (age >= 45) s += 2;
    if (bmi >= 25) s += 2;
    if (diet.toLowerCase().includes("unhealthy")) s += 2;
    if (physical.toLowerCase().includes("none")) s += 2;
    if (smokingAlcohol.toLowerCase().includes("yes")) s += 2;
    if (familyHistory.toLowerCase().includes("yes")) s += 2;
    let level = "Low";
    if (s >= 8) level = "High";
    else if (s >= 4) level = "Moderate";
    return { s, level };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("Please sign in first.");
      const { s, level } = calculateRisk();
      setScore(s);
      setRiskLevel(level);
      // Save questionnaire
      const { data: qData, error: qError } = await supabase
        .from("questionnaire")
        .insert({
          user_id: user.uid,
          age: Number(age),
          bmi: Number(bmi),
          diet,
          physical_activity: physical,
          smoking_alcohol: smokingAlcohol,
          family_history: familyHistory,
        });
      if (qError) throw qError;
      // Save risk score
      const { error: rError } = await supabase.from("risk_scores").insert({
        user_id: user.uid,
        score: s,
        risk_level: level,
        details: {
          age,
          bmi,
          diet,
          physical,
          smokingAlcohol,
          familyHistory,
        },
      });
      if (rError) throw rError;
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700 text-white">
      <h2 className="futuristic-heading mb-8">
        NCD Risk Screening Questionnaire
      </h2>
      <form
        className="glass-card p-10 w-full max-w-lg flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <input
          type="number"
          placeholder="Age"
          className="w-full mb-3 px-4 py-3 rounded-xl border border-blue-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="BMI"
          className="w-full mb-3 px-4 py-3 rounded-xl border border-purple-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={bmi}
          onChange={(e) => setBmi(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Diet (describe)"
          className="w-full mb-3 px-4 py-3 rounded-xl border border-pink-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Physical Activity (describe)"
          className="w-full mb-3 px-4 py-3 rounded-xl border border-green-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
          value={physical}
          onChange={(e) => setPhysical(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Smoking/Alcohol (yes/no)"
          className="w-full mb-3 px-4 py-3 rounded-xl border border-red-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
          value={smokingAlcohol}
          onChange={(e) => setSmokingAlcohol(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Family History (yes/no)"
          className="w-full mb-6 px-4 py-3 rounded-xl border border-yellow-400 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={familyHistory}
          onChange={(e) => setFamilyHistory(e.target.value)}
          required
        />
        <button className="neon-btn w-full py-3 text-lg" disabled={loading}>
          Calculate Risk Score
        </button>
        {score !== null && (
          <div className="mt-6 text-xl text-white/90">
            Risk Score: <span className="font-bold text-blue-400">{score}</span>{" "}
            (<span className="font-bold text-purple-400">{riskLevel}</span>{" "}
            risk)
          </div>
        )}
        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      </form>
    </div>
  );
}

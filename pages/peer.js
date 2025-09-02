import { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import { auth } from "../utils/firebaseClient";
import {
  LineChart,
  Line,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import LockIcon from "../components/LockIcon";

export default function PeerComparison() {
  const [userScore, setUserScore] = useState(null);
  const [peerAvg, setPeerAvg] = useState(null);
  const [radarData, setRadarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false); // TODO: Replace with real premium check

  useEffect(() => {
    async function fetchData() {
      const user = auth.currentUser;
      if (!user) return;
      // Get user's latest score
      const { data: scores } = await supabase
        .from("risk_scores")
        .select("*")
        .eq("user_id", user.uid)
        .order("created_at", { ascending: false })
        .limit(1);
      if (scores && scores.length > 0) setUserScore(scores[0].score);
      // Get peer average for same age range
      const { data: userProfile } = await supabase
        .from("questionnaire")
        .select("age")
        .eq("user_id", user.uid)
        .order("submitted_at", { ascending: false })
        .limit(1);
      const age =
        userProfile && userProfile.length > 0 ? userProfile[0].age : null;
      let minAge = age ? Math.floor(age / 10) * 10 : 20;
      let maxAge = minAge + 9;
      const { data: peerScores } = await supabase
        .from("questionnaire")
        .select("user_id, age")
        .gte("age", minAge)
        .lte("age", maxAge);
      const peerIds = peerScores ? peerScores.map((p) => p.user_id) : [];
      const { data: peerRiskScores } = await supabase
        .from("risk_scores")
        .select("score, details")
        .in("user_id", peerIds);
      if (peerRiskScores && peerRiskScores.length > 0) {
        setPeerAvg(
          Math.round(
            peerRiskScores.reduce((a, b) => a + b.score, 0) /
              peerRiskScores.length
          )
        );
        // Radar chart breakdown
        let breakdown = {
          bmi: 0,
          diet: 0,
          physical: 0,
          smokingAlcohol: 0,
          familyHistory: 0,
        };
        peerRiskScores.forEach((r) => {
          if (r.details) {
            breakdown.bmi += Number(r.details.bmi || 0);
            breakdown.diet +=
              r.details.diet &&
              r.details.diet.toLowerCase().includes("unhealthy")
                ? 1
                : 0;
            breakdown.physical +=
              r.details.physical &&
              r.details.physical.toLowerCase().includes("none")
                ? 1
                : 0;
            breakdown.smokingAlcohol +=
              r.details.smokingAlcohol &&
              r.details.smokingAlcohol.toLowerCase().includes("yes")
                ? 1
                : 0;
            breakdown.familyHistory +=
              r.details.familyHistory &&
              r.details.familyHistory.toLowerCase().includes("yes")
                ? 1
                : 0;
          }
        });
        setRadarData([
          { factor: "BMI", value: breakdown.bmi / peerRiskScores.length },
          { factor: "Diet", value: breakdown.diet / peerRiskScores.length },
          {
            factor: "Physical",
            value: breakdown.physical / peerRiskScores.length,
          },
          {
            factor: "Smoking/Alcohol",
            value: breakdown.smokingAlcohol / peerRiskScores.length,
          },
          {
            factor: "Family History",
            value: breakdown.familyHistory / peerRiskScores.length,
          },
        ]);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-500 to-purple-700 text-white flex flex-col items-center justify-center">
      <h2 className="futuristic-heading mb-8">
        Peer Comparison <LockIcon tooltip="Go Premium to unlock" />
      </h2>
      <div className="glass-card p-10 w-full max-w-2xl flex flex-col items-center">
        <h3 className="futuristic-heading text-xl mb-4">
          Your Risk Score vs Peer Average
        </h3>
        {isPremium ? (
          <ResponsiveContainer width="100%" height={180}>
            <LineChart
              data={[
                { name: "You", score: userScore },
                { name: "Peers", score: peerAvg },
              ]}
            >
              <XAxis dataKey="name" />
              <YAxis domain={[0, 12]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#0ea5e9"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-48 flex items-center justify-center text-white/60 text-lg">
            Premium only <LockIcon tooltip="Go Premium to unlock" />
          </div>
        )}
        <p className="text-xs text-white/70 mt-4">
          Your peers’ data is anonymized and aggregated.
        </p>
      </div>
      <div className="glass-card p-10 w-full max-w-2xl flex flex-col items-center mt-8">
        <h3 className="futuristic-heading text-xl mb-4">
          Lifestyle Breakdown (Radar Chart)
        </h3>
        {isPremium ? (
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart cx="50%" cy="50%" outerRadius={80} data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="factor" />
              <PolarRadiusAxis />
              <Radar
                name="Peers"
                dataKey="value"
                stroke="#9333ea"
                fill="#9333ea"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-48 flex items-center justify-center text-white/60 text-lg">
            Premium only <LockIcon tooltip="Go Premium to unlock" />
          </div>
        )}
      </div>
    </div>
  );
}

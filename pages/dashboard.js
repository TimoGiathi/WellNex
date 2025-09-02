import { useEffect, useState } from "react";

// Mock data for demonstration
const mockProgress = [
  { score: 3, created_at: "Jan 15", percentage: 25 },
  { score: 5, created_at: "Feb 01", percentage: 42 },
  { score: 4, created_at: "Feb 15", percentage: 33 },
  { score: 6, created_at: "Mar 01", percentage: 50 },
  { score: 7, created_at: "Mar 15", percentage: 58 },
];

// Simple Chart Component (no external dependencies)
function SimpleChart({ data }) {
  const maxScore = Math.max(...data.map((d) => d.score));

  return (
    <div className="h-48 flex items-end justify-between px-4 py-4 bg-gray-800 bg-opacity-50 rounded-lg">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center space-y-2">
          <div
            className="w-8 bg-gradient-to-t from-cyan-500 to-blue-400 rounded-t transition-all duration-1000"
            style={{
              height: `${(item.score / maxScore) * 120}px`,
              minHeight: "20px",
            }}
          ></div>
          <span className="text-xs text-gray-400 transform -rotate-45 origin-top-left">
            {item.created_at}
          </span>
        </div>
      ))}
    </div>
  );
}

// Mock IntaSend Button Component
function IntaSendButton({ amount, currency, onSuccess, className }) {
  return (
    <button
      onClick={onSuccess}
      className={`${className} px-4 py-2 rounded-lg font-semibold transition-all duration-300`}
    >
      Unlock Premium {currency} {amount}
    </button>
  );
}

export default function Dashboard() {
  const [risk, setRisk] = useState("Moderate");
  const [score, setScore] = useState(6);
  const [progress, setProgress] = useState(mockProgress);
  const [loading, setLoading] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Real-time clock effect
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Original functions from your code
  useEffect(() => {
    async function fetchData() {
      // Your original Supabase/Firebase logic would go here
      // const user = auth.currentUser;
      // if (!user) return;
      // ... rest of your data fetching logic
      setLoading(false);
    }
    if (loading) {
      fetchData();
    }
  }, [loading]);

  function getRecommendations(level) {
    if (level === "High")
      return "⚠️ Consult a doctor. Improve diet, increase activity.";
    if (level === "Moderate")
      return "⚡ Focus on healthy eating and regular exercise.";
    return "✨ Maintain excellent healthy habits!";
  }

  function getRiskColor(level) {
    switch (level) {
      case "High":
        return "text-red-400";
      case "Moderate":
        return "text-yellow-400";
      case "Low":
        return "text-green-400";
      default:
        return "text-gray-400";
    }
  }

  function getRiskBg(level) {
    switch (level) {
      case "High":
        return "bg-red-500";
      case "Moderate":
        return "bg-yellow-500";
      case "Low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  }

  function handlePremiumUnlock() {
    setIsPremium(true);
    // Show success message
    const message = document.createElement("div");
    message.className =
      "fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg z-50";
    message.textContent = "🎉 Premium Activated!";
    document.body.appendChild(message);
    setTimeout(() => {
      if (document.body.contains(message)) {
        document.body.removeChild(message);
      }
    }, 3000);
  }

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-cyan-400"></div>
        <span className="ml-4 text-cyan-400 text-lg">Loading...</span>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black text-white overflow-y-auto">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500 rounded-full opacity-5 blur-2xl animate-ping"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 border-b border-cyan-500 border-opacity-30 bg-black bg-opacity-70">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">
              HEALTH MATRIX
            </h1>
            <p className="text-cyan-300 text-xs opacity-80 tracking-wider">
              Neural Health Analytics Platform
            </p>
          </div>
          <div className="text-right">
            <div className="text-cyan-400 text-lg font-mono tracking-wider">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-cyan-300 text-xs opacity-60">
              {currentTime.toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-4 space-y-6">
        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Risk Status */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-gray-900 bg-opacity-90 border border-cyan-500 border-opacity-30 rounded-xl p-4 hover:border-cyan-400 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-cyan-400 tracking-wide">
                  RISK STATUS
                </h3>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <div className={`text-4xl font-black mb-3 ${getRiskColor(risk)}`}>
                {risk || "N/A"}
              </div>
              <div className="h-2 bg-gray-800 rounded-full mb-3 overflow-hidden">
                <div
                  className={`h-full ${getRiskBg(
                    risk
                  )} rounded-full transition-all duration-1000`}
                  style={{
                    width:
                      risk === "High"
                        ? "90%"
                        : risk === "Moderate"
                        ? "60%"
                        : "30%",
                  }}
                ></div>
              </div>
              <p className="text-gray-300 text-sm leading-tight">
                {getRecommendations(risk)}
              </p>
            </div>
          </div>

          {/* Health Score */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-gray-900 bg-opacity-90 border border-purple-500 border-opacity-30 rounded-xl p-4 hover:border-purple-400 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-purple-400 tracking-wide">
                  HEALTH SCORE
                </h3>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-purple-400 mb-2">
                  {score || "0"}
                  <span className="text-lg text-gray-500">/12</span>
                </div>
                <div className="flex justify-center mb-2">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
                    <div
                      className="absolute inset-0 rounded-full border-4 border-purple-400 transition-all duration-1000"
                      style={{
                        background: `conic-gradient(#a855f7 ${
                          (score / 12) * 360
                        }deg, transparent 0deg)`,
                      }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-purple-400">
                        {Math.round((score / 12) * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-gray-900 bg-opacity-90 border border-green-500 border-opacity-30 rounded-xl p-4 hover:border-green-400 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-green-400 tracking-wide">
                  ANALYTICS
                </h3>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Assessments</span>
                  <span className="text-green-400 font-bold text-lg">
                    {progress.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Trend</span>
                  <span className="text-green-400 font-bold">↗ Improving</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Last Check</span>
                  <span className="text-green-400 font-bold">Today</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Chart */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-gray-900 bg-opacity-90 border border-cyan-500 border-opacity-30 rounded-xl p-6 hover:border-cyan-400 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                HEALTH PROGRESSION MATRIX
              </h3>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {progress.length > 0 ? (
              <SimpleChart data={progress} />
            ) : (
              <div className="h-48 flex flex-col items-center justify-center bg-gray-800 bg-opacity-50 rounded-lg">
                <div className="text-4xl mb-3">📊</div>
                <p className="text-cyan-400 opacity-60">
                  No data streams detected
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  Complete an assessment to see your progress
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Neural Reminders */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div
              className={`relative bg-gray-900 bg-opacity-90 border rounded-xl p-4 transition-all duration-300 transform hover:scale-105 ${
                isPremium
                  ? "border-green-500 border-opacity-50"
                  : "border-indigo-500 border-opacity-30 hover:border-indigo-400"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-indigo-400 tracking-wide">
                  NEURAL REMINDERS
                </h3>
                {!isPremium && (
                  <span className="px-2 py-1 bg-yellow-500 bg-opacity-20 border border-yellow-500 border-opacity-30 rounded text-yellow-400 text-xs font-bold">
                    🔒 LOCKED
                  </span>
                )}
              </div>

              {isPremium ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30 rounded">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-sm">
                      Daily health check-in enabled
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 rounded">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-400 text-sm">
                      Weekly progress reports active
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-purple-500 bg-opacity-10 border border-purple-500 border-opacity-30 rounded">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <span className="text-purple-400 text-sm">
                      Smart recommendations enabled
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 bg-opacity-20 flex items-center justify-center border border-yellow-500 border-opacity-30">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4">
                    Unlock AI-powered health reminders and personalized insights
                  </p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Daily check-in notifications</div>
                    <div>• Weekly progress analysis</div>
                    <div>• Smart health recommendations</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Premium Access */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-xl blur opacity-40 group-hover:opacity-70 transition duration-1000 animate-pulse"></div>
            <div className="relative bg-gray-900 bg-opacity-90 border border-yellow-500 border-opacity-50 rounded-xl p-4 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center animate-bounce shadow-lg">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-3">
                  PREMIUM ACCESS
                </h3>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  Advanced analytics, AI insights, and personalized health
                  optimization protocols
                </p>

                {!isPremium ? (
                  <IntaSendButton
                    amount={280}
                    currency="KES"
                    onSuccess={handlePremiumUnlock}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-black font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg"
                  />
                ) : (
                  <div className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center shadow-lg">
                    <span className="mr-2">✅</span>
                    PREMIUM ACTIVE
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center pb-4">
          <button className="group relative px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-white hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-110 shadow-lg">
            <span className="flex items-center">
              <span className="mr-2">📊</span>
              New Assessment
            </span>
          </button>

          <button className="group relative px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110 shadow-lg">
            <span className="flex items-center">
              <span className="mr-2">📈</span>
              View Reports
            </span>
          </button>

          <button className="group relative px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl font-bold text-white hover:from-emerald-500 hover:to-teal-500 transition-all duration-300 transform hover:scale-110 shadow-lg">
            <span className="flex items-center">
              <span className="mr-2">⚙️</span>
              Settings
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

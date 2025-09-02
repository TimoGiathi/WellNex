import Link from "next/link";

export default function Home() {
  return (
    <>
      <style jsx>{`
        .hero-background {
          background: radial-gradient(
              circle at 30% 20%,
              #2d1b69 0%,
              transparent 50%
            ),
            radial-gradient(circle at 70% 80%, #1e3a8a 0%, transparent 50%),
            linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
          position: relative;
          overflow: hidden;
        }

        .hero-background::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(
              circle at 10% 10%,
              rgba(59, 130, 246, 0.15) 0%,
              transparent 40%
            ),
            radial-gradient(
              circle at 90% 90%,
              rgba(147, 51, 234, 0.1) 0%,
              transparent 40%
            ),
            radial-gradient(
              circle at 50% 50%,
              rgba(34, 197, 94, 0.05) 0%,
              transparent 60%
            );
          animation: backgroundFloat 20s ease-in-out infinite;
          pointer-events: none;
        }

        .hero-background::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(
              circle at 25% 25%,
              rgba(255, 255, 255, 0.02) 1px,
              transparent 1px
            ),
            radial-gradient(
              circle at 75% 75%,
              rgba(255, 255, 255, 0.02) 1px,
              transparent 1px
            );
          background-size: 50px 50px, 80px 80px;
          animation: stars 30s linear infinite;
          pointer-events: none;
        }

        .title-modern {
          background: linear-gradient(
            135deg,
            #ffffff 0%,
            #3b82f6 30%,
            #8b5cf6 70%,
            #ffffff 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200% 200%;
          animation: gradientShift 8s ease-in-out infinite;
          filter: drop-shadow(0 4px 20px rgba(59, 130, 246, 0.3));
        }

        .subtitle-glow {
          color: #e2e8f0;
          text-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
          animation: subtleGlow 6s ease-in-out infinite alternate;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          border: 2px solid rgba(59, 130, 246, 0.4);
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          margin: 0.5rem 1.5rem;
        }

        .btn-primary::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.6s;
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          box-shadow: 0 12px 40px rgba(59, 130, 246, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          transform: translateY(-2px) scale(1.02);
        }

        .btn-secondary {
          background: rgba(30, 41, 59, 0.8);
          border: 2px solid rgba(148, 163, 184, 0.3);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          margin: 0.5rem 1.5rem;
        }

        .btn-secondary:hover {
          background: rgba(51, 65, 85, 0.9);
          border-color: rgba(148, 163, 184, 0.6);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
          transform: translateY(-2px);
        }

        .feature-card {
          background: linear-gradient(
            145deg,
            rgba(30, 41, 59, 0.6) 0%,
            rgba(51, 65, 85, 0.4) 100%
          );
          border: 1px solid rgba(148, 163, 184, 0.2);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 1.5rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          height: 300px;
          width: 100%;
          box-sizing: border-box;
          display: block;
          margin: 1rem 2rem 1rem 2rem;
        }

        .card-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          height: 100%;
          justify-content: center;
          width: 100%;
          position: relative;
          z-index: 2;
          padding: 0;
          box-sizing: border-box;
        }

        .feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(59, 130, 246, 0.6),
            transparent
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .feature-card:hover::before {
          opacity: 1;
        }

        .feature-card:hover {
          background: linear-gradient(
            145deg,
            rgba(30, 41, 59, 0.8) 0%,
            rgba(51, 65, 85, 0.6) 100%
          );
          border-color: rgba(59, 130, 246, 0.4);
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(59, 130, 246, 0.1);
        }

        .premium-card {
          background: linear-gradient(
            145deg,
            rgba(139, 92, 246, 0.1) 0%,
            rgba(168, 85, 247, 0.1) 50%,
            rgba(236, 72, 153, 0.1) 100%
          );
          border: 2px solid rgba(139, 92, 246, 0.4);
          position: relative;
        }

        .premium-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            45deg,
            rgba(139, 92, 246, 0.1),
            rgba(168, 85, 247, 0.1),
            rgba(236, 72, 153, 0.1)
          );
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .premium-card:hover::before {
          opacity: 1;
        }

        .premium-card:hover {
          border-color: rgba(139, 92, 246, 0.8);
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.2),
            0 0 0 1px rgba(139, 92, 246, 0.2);
        }

        .icon-container {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          background: linear-gradient(
            135deg,
            rgba(59, 130, 246, 0.2) 0%,
            rgba(147, 51, 234, 0.2) 100%
          );
          border: 1px solid rgba(59, 130, 246, 0.3);
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .feature-card:hover .icon-container {
          background: linear-gradient(
            135deg,
            rgba(59, 130, 246, 0.3) 0%,
            rgba(147, 51, 234, 0.3) 100%
          );
          border-color: rgba(59, 130, 246, 0.6);
          transform: scale(1.1);
        }

        .premium-icon {
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 0.3) 0%,
            rgba(236, 72, 153, 0.3) 100%
          );
          border-color: rgba(139, 92, 246, 0.4);
        }

        .premium-card:hover .premium-icon {
          background: linear-gradient(
            135deg,
            rgba(139, 92, 246, 0.5) 0%,
            rgba(236, 72, 153, 0.5) 100%
          );
          border-color: rgba(139, 92, 246, 0.8);
        }

        .card-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          color: #93c5fd;
          transition: color 0.3s ease;
          line-height: 1.3;
          width: 100%;
          text-align: center;
          word-break: normal;
          overflow-wrap: break-word;
          white-space: normal;
        }

        .card-description {
          color: #cbd5e1;
          line-height: 1.5;
          font-size: 0.875rem;
          transition: color 0.3s ease;
          width: 100%;
          text-align: center;
          word-break: normal;
          overflow-wrap: break-word;
          white-space: normal;
          margin: 0;
        }

        .feature-card:hover .card-title {
          color: #dbeafe;
        }

        .feature-card:hover .card-description {
          color: #e2e8f0;
        }

        .premium-title {
          color: #d8b4fe !important;
        }

        .premium-card:hover .premium-title {
          color: #e9d5ff !important;
        }

        .btn-icon-container {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          margin-right: 0.75rem;
        }

        .btn-primary:hover .btn-icon-container {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.3);
          transform: scale(1.05);
        }

        .btn-secondary:hover .btn-icon-container {
          background: rgba(148, 163, 184, 0.2);
          border-color: rgba(148, 163, 184, 0.4);
          transform: scale(1.05);
        }

        @keyframes backgroundFloat {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(-10px, -10px) rotate(1deg);
          }
          50% {
            transform: translate(10px, -5px) rotate(-1deg);
          }
          75% {
            transform: translate(-5px, 10px) rotate(0.5deg);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes subtleGlow {
          0% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          100% {
            text-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
          }
        }

        @keyframes stars {
          from {
            transform: translateY(0px);
          }
          to {
            transform: translateY(-100px);
          }
        }

        .floating-element {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>

      <main className="min-h-screen hero-background text-white relative">
        <div className="max-w-7xl mx-auto px-12 py-12 relative z-10">
          {/* Hero Section */}
          <div className="text-center mb-16 mx-8">
            <div className="floating-element">
              <h1 className="text-6xl md:text-8xl font-black title-modern mb-6 leading-tight px-4">
                WellNex Health
              </h1>
            </div>
            <h2 className="text-2xl md:text-3xl font-light subtitle-glow mb-8 max-w-3xl mx-auto px-4">
              AI-Powered NCD Risk Screening & Health Intelligence Platform
            </h2>
            <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12 px-4">
              Revolutionize your wellness journey with cutting-edge artificial
              intelligence, comprehensive risk assessment, and a thriving
              community ecosystem designed to prevent non-communicable diseases
              before they start.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 px-4">
              <Link
                href="/auth"
                className="btn-primary text-white px-8 py-4 rounded-2xl font-semibold no-underline inline-flex items-center text-lg min-w-[220px] justify-center"
              >
                <div className="btn-icon-container">
                  <span className="text-xl">🚀</span>
                </div>
                Get Started
              </Link>
              <Link
                href="/auth"
                className="btn-secondary text-slate-200 px-8 py-4 rounded-2xl font-semibold no-underline inline-flex items-center text-lg min-w-[220px] justify-center"
              >
                <div className="btn-icon-container">
                  <span className="text-xl">👤</span>
                </div>
                Sign In
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 max-w-6xl mx-auto px-4">
            <div className="feature-card group">
              <Link
                href="/dashboard"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container">
                    <span className="text-3xl">📊</span>
                  </div>
                  <h3 className="card-title">Smart Dashboard</h3>
                  <p className="card-description">
                    Experience your health data through beautiful, intuitive
                    visualizations with real-time AI insights and predictive
                    analytics.
                  </p>
                </div>
              </Link>
            </div>

            <div className="feature-card group">
              <Link
                href="/questionnaire"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container">
                    <span className="text-3xl">🧬</span>
                  </div>
                  <h3 className="card-title">Health Assessment</h3>
                  <p className="card-description">
                    Complete comprehensive health screening powered by advanced
                    algorithms to identify and prevent potential health risks.
                  </p>
                </div>
              </Link>
            </div>

            <div className="feature-card group">
              <Link
                href="/peer"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container">
                    <span className="text-3xl">📈</span>
                  </div>
                  <h3 className="card-title">Peer Analytics</h3>
                  <p className="card-description">
                    Benchmark your health metrics against similar demographics
                    with privacy-protected, anonymized comparison insights.
                  </p>
                </div>
              </Link>
            </div>

            <div className="feature-card group">
              <Link
                href="/community"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container">
                    <span className="text-3xl">🌐</span>
                  </div>
                  <h3 className="card-title">Community Hub</h3>
                  <p className="card-description">
                    Connect with a supportive wellness community and access our
                    comprehensive FAQ database for instant health guidance.
                  </p>
                </div>
              </Link>
            </div>

            <div className="feature-card group">
              <Link
                href="/resources"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container">
                    <span className="text-xl">📚</span>
                  </div>
                  <h3 className="card-title">Knowledge Base</h3>
                  <p className="card-description">
                    Access curated health resources, evidence-based articles,
                    and educational materials from leading medical
                    professionals.
                  </p>
                </div>
              </Link>
            </div>

            <div className="feature-card premium-card group">
              <Link
                href="/payment"
                className="no-underline text-white block w-full h-full"
              >
                <div className="card-content">
                  <div className="icon-container premium-icon">
                    <span className="text-3xl">✨</span>
                  </div>
                  <h3 className="card-title premium-title">
                    Premium Experience
                  </h3>
                  <p className="card-description">
                    Unlock advanced AI coaching, personalized health plans, and
                    priority access to cutting-edge wellness features.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center mt-16 pt-12 border-t border-slate-700/50 mx-8">
            <div className="max-w-3xl mx-auto px-4">
              <h3 className="text-3xl font-bold mb-6 text-slate-200">
                Your Health, Reimagined
              </h3>
              <p className="text-lg text-slate-400 leading-relaxed">
                Join thousands of users who are taking control of their health
                with data-driven insights, AI-powered recommendations, and a
                community that supports your wellness goals every step of the
                way.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

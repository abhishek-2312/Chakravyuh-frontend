import Link from "next/link";
import Navbar from "../components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b
from-gray-50 via-white to-gray-100
dark:from-gray-900 dark:via-gray-900 dark:to-black">

      {/* Minimal Navbar */}
      <Navbar minimal />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-6xl font-bold mb-6 leading-tight pb-2 bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Chakravyuh AI
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mb-10">
          The Autonomous Strategic Sales Intelligence Engine – Eliminate Blind
          Outreach with Real-Time AI Power
        </p>

        <Link
          href="/onboarding"
          className="bg-linear-to-r from-purple-500 to-blue-500  text-white px-8 py-3 rounded-full
                     hover:scale-105 hover:shadow-xl
                     transition-all duration-300"
        >
          Start Your Radar
        </Link>

      </section>

      {/* Features Section */}
      <section className="py-24 px-8 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="
bg-white dark:bg-gray-800
border border-purple-200 dark:border-gray-500
rounded-xl
p-6
transition-all duration-300
hover:shadow-xl
hover:-translate-y-1
hover:border-purple-400
dark:hover:border-purple-400
">
            <h3 className="font-semibold mb-3">
              Trigger-Event Radar
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Live monitoring of news and financial signals to identify
              high-intent sales moments.
            </p>
          </div>

          <div className="
bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-500
rounded-xl
p-6
transition-all duration-300
hover:shadow-xl
hover:-translate-y-1
hover:border-purple-400
dark:hover:border-purple-400
">
            <h3 className="font-semibold mb-3">
              AI Battle Cards
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Dynamic synthesis of competitor data into hyper-personalized
              sales strategies.
            </p>
          </div>

          <div className="
bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-500
rounded-xl
p-6
transition-all duration-300
hover:shadow-xl
hover:-translate-y-1
hover:border-purple-400
dark:hover:border-purple-400
">
            <h3 className="font-semibold mb-3">
              OutReach
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              A strategic interface guiding reps on who to contact,
              why now, and how to win.
            </p>
          </div>

        </div>

      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-8 text-center">

        <h2 className="text-3xl font-bold mb-10">
          Tech Stacks
        </h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">

          {[
            "Gemini 2.0 Flash",
            "Serper API",
            "NextJS",
            "NodeJS",
            "Express",
            "NewsAPI"
          ].map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2bg-gray-200 dark:bg-gray-700
text-gray-800 dark:text-gray-200 rounded-full text-sm
                         transition-all duration-300
                         hover:bg-linear-to-r from-purple-500 to-blue-500 hover:text-white hover:scale-105"
            >
              {tech}
            </span>
          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t text-center py-6 text-sm text-gray-500 dark:text-gray-400">
        © 2026 Team SlingItOut | Chakravyuh AI – Powered by Stupidity
      </footer>

    </div>
  );
}
// src/app/components/HomeComp.tsx
"use client";
import Link from "next/link";

export default function HomeComp() {
  return (
    <main className="min-h-[calc(100vh-4rem)] flex flex-col justify-center bg-gradient-to-br from-base-200 via-base-100 to-base-200">
      <div className="container mx-auto w-[92%] flex flex-col items-center text-center py-12">
        
        {/* Hero */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Quizzy
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg opacity-80">
          Test your knowledge across multiple categories, from General Knowledge
          to Science, Sports, and more. Choose a category, set your difficulty,
          and challenge yourself with fun trivia questions!
        </p>

        {/* Call to Action */}
        <div className="mt-8 flex gap-4">
          <Link href="/category/9" className="btn btn-primary rounded-xl px-6 text-lg">
            Start Now
          </Link>
          <Link href="/about" className="btn btn-outline rounded-xl px-6 text-lg">
            Learn More
          </Link>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 w-full max-w-5xl">
          <div className="card bg-base-100 shadow-lg border rounded-2xl p-6 hover:shadow-xl transition">
            <div className="text-3xl">🧠</div>
            <h2 className="mt-3 text-xl font-semibold">Multiple Categories</h2>
            <p className="mt-2 text-sm opacity-70">
              Explore quizzes in History, Sports, Computers, Music, and many more.
            </p>
          </div>

          <div className="card bg-base-100 shadow-lg border rounded-2xl p-6 hover:shadow-xl transition">
            <div className="text-3xl">⚡</div>
            <h2 className="mt-3 text-xl font-semibold">Difficulty Levels</h2>
            <p className="mt-2 text-sm opacity-70">
              Pick from easy, medium, or hard questions to match your mood.
            </p>
          </div>

          <div className="card bg-base-100 shadow-lg border rounded-2xl p-6 hover:shadow-xl transition">
            <div className="text-3xl">🏆</div>
            <h2 className="mt-3 text-xl font-semibold">Track Progress</h2>
            <p className="mt-2 text-sm opacity-70">
              Keep track of your score and improve with every game you play.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

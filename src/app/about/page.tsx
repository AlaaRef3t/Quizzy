// src/app/about/page.tsx
import React from "react";

export default function AboutPage() {
  return (
    <main className="container mx-auto w-[92%] py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          About Quizzy
        </h1>
        <p className="mt-4 text-lg opacity-80">
          Quizzy is a simple and fun trivia application built with Next.js,
          TailwindCSS, and DaisyUI. It uses the{" "}
          <a
            href="https://opentdb.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="link link-primary"
          >
            Open Trivia Database
          </a>{" "}
          API to provide thousands of trivia questions across different
          categories.
        </p>

        {/* Features */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card bg-base-100 shadow-md border rounded-2xl p-6 hover:shadow-lg transition">
            <div className="text-3xl">📚</div>
            <h2 className="mt-3 text-xl font-semibold">Wide Categories</h2>
            <p className="mt-2 opacity-70 text-sm">
              Choose from General Knowledge, Science, History, Movies, Sports,
              and more.
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border rounded-2xl p-6 hover:shadow-lg transition">
            <div className="text-3xl">⚡</div>
            <h2 className="mt-3 text-xl font-semibold">Customizable Quizzes</h2>
            <p className="mt-2 opacity-70 text-sm">
              Set your preferred difficulty and question type (multiple choice or
              true/false).
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border rounded-2xl p-6 hover:shadow-lg transition">
            <div className="text-3xl">🏆</div>
            <h2 className="mt-3 text-xl font-semibold">Track Your Score</h2>
            <p className="mt-2 opacity-70 text-sm">
              See how many questions you got right and challenge yourself to
              beat your high score.
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border rounded-2xl p-6 hover:shadow-lg transition">
            <div className="text-3xl">🌙</div>
            <h2 className="mt-3 text-xl font-semibold">Dark/Light Theme</h2>
            <p className="mt-2 opacity-70 text-sm">
              Enjoy the app in your preferred style with a smooth theme toggle.
            </p>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center opacity-70 text-sm">
          Built with ❤️ using Next.js & Open Trivia DB API.
        </div>
      </div>
    </main>
  );
}

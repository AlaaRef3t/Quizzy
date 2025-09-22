// src/app/components/QuizRunner.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Props, Question } from "../interfaces/ques.model";


export default function QuizRunner({
    category,
    amount = 10,
    difficulty = "medium",
    type = "boolean",
}: Props) {
    const [status, setStatus] = useState<
        "idle" | "loading" | "playing" | "done" | "error"
    >("idle");
    const [qs, setQs] = useState<Question[]>([]);
    const [idx, setIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [err, setErr] = useState<string | undefined>();
    const current = qs[idx];

    useEffect(() => {
        const load = async () => {
            setStatus("loading");
            setErr(undefined);
            setIdx(0);
            setScore(0);
            try {
                const params = new URLSearchParams({
                    category: String(category),
                    amount: String(amount),
                    difficulty,
                    type,
                });
                const res = await fetch(`/api/trivia?${params.toString()}`, {
                    cache: "no-store",
                });
                const data = await res.json();
                if (!data.ok) throw new Error(data.error || `API code ${data.code || "?"}`);
                setQs(data.results as Question[]);
                setStatus("playing");
            } catch (error: unknown) {
                if (error instanceof Error) {
                    setErr(error.message);
                } else {
                    setErr("Failed to load questions");
                }
                setStatus("error");
            }
        };
        load();
    }, [category, amount, difficulty, type]);

    const progress = useMemo(() => {
        const total = qs.length || 1;
        return Math.round((idx / total) * 100);
    }, [idx, qs.length]);

    const answer = (choice: string) => {
        const isCorrect = choice === current.correct;
        setScore((s) => s + (isCorrect ? 1 : 0));
        const next = idx + 1;
        if (next >= qs.length) setStatus("done");
        else setIdx(next);
    };

    if (status === "loading")
        return (
            <div className="rounded-2xl bg-base-100 border p-6 shadow-sm">
                <div className="skeleton h-6 w-40 mb-3" />
                <div className="skeleton h-5 w-72 mb-2" />
                <div className="skeleton h-24 w-full" />
            </div>
        );

    if (status === "error")
        return (
            <div className="alert alert-error">
                <span>⚠️ Error: {err}</span>
            </div>
        );

    if (status === "done")
        return (
            <div className="rounded-2xl bg-base-100 border p-6 shadow-sm text-center">
                <div className="text-2xl font-bold">Result</div>
                <div className="mt-2">
                    You scored {score} out of {qs.length}
                </div>
                <div className="mt-4">
                    <button
                        className="btn btn-primary rounded-xl"
                        onClick={() => {
                            // reload same settings
                            setStatus("idle");
                            setIdx(0);
                            setScore(0);
                            const t = setTimeout(() => setStatus("loading"), 0);
                            clearTimeout(t);
                        }}
                    >
                        Play Again
                    </button>
                </div>
            </div>
        );

    if (status === "playing" && current)
        return (
            <div className="rounded-2xl bg-base-100 border p-6 shadow-sm">
                <div className="flex items-center justify-between text-sm opacity-70">
                    <span>{current.category}</span>
                    <span>
                        Question {idx + 1} / {qs.length}
                    </span>
                </div>

                <div className="mt-3 h-2 bg-base-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="mt-5 text-lg font-semibold leading-7">
                    {current.question}
                </div>

                <div className="mt-4 grid gap-2">
                    {current.choices.map((ch) => (
                        <button
                            key={ch}
                            onClick={() => answer(ch)}
                            className="btn btn-outline rounded-xl justify-start"
                        >
                            {ch}
                        </button>
                    ))}
                </div>
            </div>
        );

    return null;
}

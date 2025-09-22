// src/app/api/trivia/route.ts
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = "https://opentdb.com/api.php";
const TOKEN_API_URL = "https://opentdb.com/api_token.php";

// وظيفة لفك ترميز الرموز الخاصة في النصوص القادمة من API
function decodeEntities(text: string) {
  return text
    .replaceAll("&quot;", '"')
    .replaceAll("&#039;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&eacute;", "é")
    .replaceAll("&pi;", "π");
}

// الحصول على Session Token من الكوكيز أو إنشاء واحد جديد
async function getOrCreateSessionToken() {
  const cookieStore = cookies();
  const existingToken = (await cookieStore).get("trivia_token")?.value;
  if (existingToken) return existingToken;

  const response = await fetch(`${TOKEN_API_URL}?command=request`, { cache: "no-store" });
  const responseData: { token?: string } = await response.json();

  const newToken = responseData?.token;
  if (!newToken) throw new Error("Failed to get session token");

  (await cookieStore).set("trivia_token", newToken, {
    httpOnly: true,
    maxAge: 60 * 60 * 6, // 6 hours
    path: "/",
  });

  return newToken;
}

// استدعاء API مرة واحدة مع باراميترات محددة
async function fetchTriviaData(parameters: URLSearchParams) {
  const response = await fetch(`${API_URL}?${parameters.toString()}`, { cache: "no-store" });
  return response.json();
}

// الـ GET handler
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const categoryParam = searchParams.get("category") ?? "";
    const amountParam = searchParams.get("amount") ?? "10";
    const difficultyParam = searchParams.get("difficulty") ?? "medium";
    const typeParam = searchParams.get("type") ?? "boolean";

    const sessionToken = await getOrCreateSessionToken();

    const queryParams = new URLSearchParams({
      amount: amountParam,
      token: sessionToken,
      encode: "url3986",
    });

    if (categoryParam) queryParams.set("category", categoryParam);
    if (difficultyParam) queryParams.set("difficulty", difficultyParam);
    if (typeParam) queryParams.set("type", typeParam);

    let triviaData = await fetchTriviaData(queryParams);

    // لو الـ token خلص
    if (triviaData?.response_code === 4) {
      await fetch(`${TOKEN_API_URL}?command=reset&token=${sessionToken}`, { cache: "no-store" });
      triviaData = await fetchTriviaData(queryParams);
    }

    // لو Rate limit اتعدى
    if (triviaData?.response_code === 5) {
      await new Promise(resolve => setTimeout(resolve, 6000));
      triviaData = await fetchTriviaData(queryParams);
    }

    // لو مفيش نتائج
    if (triviaData?.response_code === 1) {
      return NextResponse.json(
        { ok: false, error: "No results available, try different settings" },
        { status: 200 }
      );
    }

    // تجهيز الأسئلة للعرض
    const results = (triviaData.results || []).map(
      (questionObject: {
        category: string;
        difficulty: string;
        type: string;
        question: string;
        correct_answer: string;
        incorrect_answers: string[];
      }) => {
        const questionText = decodeEntities(decodeURIComponent(questionObject.question));
        const correctAnswer = decodeEntities(decodeURIComponent(questionObject.correct_answer));
        const incorrectAnswers = questionObject.incorrect_answers.map((answer: string) =>
          decodeEntities(decodeURIComponent(answer))
        );
        const allChoices = [...incorrectAnswers, correctAnswer].sort(() => Math.random() - 0.5);

        return {
          category: questionObject.category,
          difficulty: questionObject.difficulty,
          type: questionObject.type,
          question: questionText,
          correct: correctAnswer,
          choices: allChoices,
        };
      }
    );

    return NextResponse.json({ ok: true, results });
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ ok: false, error: errorMessage }, { status: 500 });
  }
}

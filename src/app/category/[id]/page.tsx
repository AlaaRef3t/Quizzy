import { CATEGORIES } from "@/components/data/categories";
import QuizRunner from "@/components/quizRunner/QuizRunner";

export default function PageId({ params }: { params: { id: string } }) {
  const idNum = Number(params.id);
  const cat = CATEGORIES.find((c) => c.id === idNum);

  if (!cat) {
    return <div className="p-10 text-center text-red-500">⚠️ Category not found</div>;
  }

  return (
    <main className="container mx-auto w-[92%] py-10">
      <div className="max-w-2xl mx-auto">
        <div className="card bg-base-100 shadow-xl border rounded-2xl">
          <div className="card-body">
            <h1 className="card-title text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {cat.name}
            </h1>
            <p className="opacity-70">
              You will now start 10 questions in the{" "}
              <span className="font-semibold">{cat.name}</span> category.
            </p>
            <div className="mt-4">
              <QuizRunner category={cat.id} amount={10} difficulty="medium" type="boolean" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

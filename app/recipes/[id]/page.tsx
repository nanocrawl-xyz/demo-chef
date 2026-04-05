import Link from "next/link";
import { notFound } from "next/navigation";
import recipes from "../../../data/recipes.json";

export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <Link
        href="/recipes"
        className="text-sm text-gray-500 hover:text-gray-300 mb-6 inline-block"
      >
        &larr; All Recipes
      </Link>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />

      <div className="flex items-center gap-3 mb-2">
        <span className="text-xs px-2 py-0.5 rounded-full bg-orange-400/10 text-orange-400">
          {recipe.cuisine}
        </span>
      </div>

      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>

      <div className="flex gap-6 text-sm text-gray-400 mb-8">
        <span>Prep: {recipe.prepTime}</span>
        <span>Cook: {recipe.cookTime}</span>
        <span>Servings: {recipe.servings}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="md:col-span-1">
          <h2 className="text-lg font-semibold mb-3">Ingredients</h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-orange-400 mt-1">*</span>
                {ing}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-3">Instructions</h2>
          <ol className="space-y-4">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-400/10 text-orange-400 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-3">Nutrition per Serving</h2>
        <div className="grid grid-cols-4 gap-4 text-center text-sm">
          <div>
            <div className="text-2xl font-bold text-orange-400">{recipe.nutrition.calories}</div>
            <div className="text-gray-500">Calories</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{recipe.nutrition.protein}</div>
            <div className="text-gray-500">Protein</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{recipe.nutrition.carbs}</div>
            <div className="text-gray-500">Carbs</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{recipe.nutrition.fat}</div>
            <div className="text-gray-500">Fat</div>
          </div>
        </div>
      </div>
    </div>
  );
}

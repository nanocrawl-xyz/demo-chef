import Link from "next/link";
import recipes from "../../data/recipes.json";

export default function RecipesPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Recipes</h1>
        <p className="text-gray-400 text-sm">
          {recipes.length} recipes from around the world. Free to browse — AI agents pay $0.002 per full recipe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            href={`/recipes/${recipe.id}`}
            className="group bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-colors"
          >
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-400/10 text-orange-400">
                  {recipe.cuisine}
                </span>
                <span className="text-xs text-gray-500">{recipe.prepTime} prep</span>
              </div>
              <h2 className="font-semibold group-hover:text-orange-400 transition-colors">
                {recipe.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {recipe.servings} servings &middot; {recipe.ingredients.length} ingredients
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

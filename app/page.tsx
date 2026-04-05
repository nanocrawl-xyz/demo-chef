import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          Recipes that{" "}
          <span className="text-orange-400">pay you back</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
          Food bloggers earn money every time an AI reads their recipes.
          Humans browse free — AI agents pay $0.002 per recipe.
        </p>
        <p className="text-gray-500 max-w-xl mx-auto mb-8">
          When an AI agent or crawler requests a recipe, it pays a micropayment
          in USDC via the x402 protocol. No subscriptions, no ads — just fair
          compensation for content creators.
        </p>
        <Link
          href="/recipes"
          className="inline-block px-6 py-3 bg-orange-400 text-gray-950 font-semibold rounded-lg hover:bg-orange-300 transition-colors"
        >
          Browse Recipes
        </Link>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-3">Pricing for AI Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex justify-between md:flex-col md:gap-1">
            <span className="text-gray-400">Full recipe page</span>
            <span className="font-mono text-orange-400">$0.002</span>
          </div>
          <div className="flex justify-between md:flex-col md:gap-1">
            <span className="text-gray-400">After 10 recipes</span>
            <span className="font-mono text-green-400">25% off</span>
          </div>
          <div className="flex justify-between md:flex-col md:gap-1">
            <span className="text-gray-400">After 20 recipes</span>
            <span className="font-mono text-green-400">50% off</span>
          </div>
        </div>
      </div>
    </div>
  );
}

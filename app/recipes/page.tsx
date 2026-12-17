import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getAllRecipes, getAllCategories, getAllTags } from '@/lib/recipes';
import RecipesClient from '@/components/RecipesClient';

export const metadata: Metadata = {
  title: 'Recipes - Cooking',
  description: 'Browse our collection of delicious recipes',
};

export default function RecipesPage() {
  const recipes = getAllRecipes();
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="space-y-4 sm:space-y-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
        Recipes
      </h1>

      <Suspense fallback={
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          Loading recipes...
        </div>
      }>
        <RecipesClient recipes={recipes} categories={categories} tags={tags} />
      </Suspense>
    </div>
  );
}

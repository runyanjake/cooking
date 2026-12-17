import Link from 'next/link';
import Image from 'next/image';
import type { RecipeMetadata } from '@/lib/recipes';
import { resolveRecipeAssetUrl } from '@/lib/recipe-urls';
import { capitalize } from '@/lib/format';

interface RecipeCardProps {
  recipe: RecipeMetadata;
}

// A compact row (thumbnail beside text) on phones; a stacked card from `sm` up
export default function RecipeGridCard({ recipe }: RecipeCardProps) {
  const imageSrc = recipe.displayPhoto ? resolveRecipeAssetUrl(recipe, recipe.displayPhoto) : null;

  return (
    <Link
      href={`/recipes/${recipe.category}/${recipe.slug}`}
      className="group flex sm:block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative w-28 shrink-0 self-stretch min-h-28 sm:w-auto sm:min-h-0 sm:aspect-video bg-gray-200 dark:bg-gray-700 overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 639px) 112px, (max-width: 1279px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div className="flex items-center justify-center h-full text-3xl sm:text-4xl text-gray-400 dark:text-gray-600" aria-hidden="true">
            🍽️
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 p-3 sm:p-4 space-y-1 sm:space-y-2">
        <h3 className="text-base sm:text-lg font-semibold leading-snug text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {recipe.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {recipe.description}
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-500">
          {recipe.servings} servings
          {recipe.tags.length > 0 && (
            <span className="sm:hidden">
              {' · '}
              {recipe.tags.slice(0, 2).map(capitalize).join(', ')}
              {recipe.tags.length > 2 && ` +${recipe.tags.length - 2}`}
            </span>
          )}
        </p>

        {recipe.tags.length > 0 && (
          <ul className="hidden sm:flex flex-wrap gap-1" aria-label="Tags">
            {recipe.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
              >
                {capitalize(tag)}
              </li>
            ))}
            {recipe.tags.length > 3 && (
              <li className="px-2 py-1 text-xs text-gray-500 dark:text-gray-500">
                +{recipe.tags.length - 3} more
              </li>
            )}
          </ul>
        )}
      </div>
    </Link>
  );
}

import { useState } from 'react'
import Icon from './Icon.jsx'
import { Flags } from './Flags.jsx'
import TastePill from './TastePill.jsx'

function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false)
  const box = 'w-full aspect-square rounded-lg bg-surface-container'

  if (!src || failed) {
    return (
      <div className={`${box} flex items-center justify-center text-outline`} role="img" aria-label={alt}>
        <Icon name="photo_camera" className="text-display-lg-mobile" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${box} object-cover`}
    />
  )
}

export default function DishDetail({ dish, onBack }) {
  const { recipe } = dish
  const recipeMeta = [
    recipe.serves && `Serves ${recipe.serves}`,
    recipe.time,
  ].filter(Boolean).join(' · ')

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin pt-lg pb-2xl flex flex-col gap-xl desktop:pt-2xl">
      {/* Back header */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-xs -ml-sm px-sm py-xs rounded-md font-label text-label-lg text-on-surface hover:bg-surface-container-low hover:text-on-surface-variant active:scale-[0.98] transition-[background-color,transform,color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon name="arrow_back" />
          <span>Menu</span>
        </button>
      </header>

      {/* Photo + title (side by side on desktop) */}
      <div className="flex flex-col gap-xl desktop:grid desktop:grid-cols-2 desktop:gap-2xl desktop:items-center">
        <Photo src={dish.photo} alt={`Home-cooked ${dish.name}`} />

        <section className="flex flex-col gap-xs">
          <div className="flex items-center gap-sm">
            <span className="font-label text-label-sm text-on-surface-variant">{dish.section}</span>
            <Flags codes={dish.flags} label={dish.cuisine} />
          </div>
          <h1 className="font-display text-display-lg-mobile desktop:text-display-lg text-on-surface text-balance">
            {dish.name}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant pt-xs text-pretty">
            {dish.description}
          </p>
        </section>
      </div>

      {/* Recipe card */}
      <article className="bg-surface-container-low border border-outline-variant rounded-md p-lg flex flex-col gap-lg desktop:p-xl">
        <header className="flex items-baseline justify-between border-b border-outline-variant pb-sm">
          <h2 className="font-title text-title-md text-on-surface">Recipe</h2>
          {recipeMeta && (
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {recipeMeta}
            </span>
          )}
        </header>

        <div className="flex flex-col gap-lg desktop:grid desktop:grid-cols-2 desktop:gap-2xl desktop:items-start">
          <div>
            <h3 className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
              Ingredients
            </h3>
            <ul className="divide-y divide-outline-variant">
              {recipe.ingredients.map((item) => (
                <li key={item.text} className="py-sm flex items-center justify-between gap-sm">
                  <span className="font-body text-body-md text-on-surface">{item.text}</span>
                  {item.tastes.length > 0 && (
                    <div className="flex items-center gap-xs shrink-0">
                      {item.tastes.map((t) => (
                        <TastePill key={t} taste={t} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider mb-sm">
              Steps
            </h3>
            <ol className="flex flex-col gap-md">
              {recipe.steps.map((step, i) => (
                <li key={step} className="flex gap-md items-start">
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums pt-xs">
                    {i + 1}.
                  </span>
                  <span className="font-body text-body-md text-on-surface text-pretty">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.notes && (
          <p className="font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-sm text-pretty">
            Note: {recipe.notes}
          </p>
        )}
      </article>
    </main>
  )
}
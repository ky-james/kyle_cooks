import { useState } from 'react'
import Icon from './Icon.jsx'
import { Flags } from './Flags.jsx'
import CountryCarousel from './CountryCarousel.jsx'
import { FLAG_NAMES } from '../data/flagNames.js'

// Small square photo; shows a camera placeholder if there's no photo or it fails to load.
function Thumb({ src, alt }) {
  const [failed, setFailed] = useState(false)
  const box = 'w-12 h-12 desktop:w-16 desktop:h-16 rounded-md bg-surface-container shrink-0'

  if (!src || failed) {
    return (
      <div className={`${box} flex items-center justify-center text-outline`} aria-hidden="true">
        <Icon name="photo_camera" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${box} object-cover`}
    />
  )
}

// [{ section: 'Soups', items: [...] }, ...] in the order sections first appear in dishes.js
function groupBySection(dishes) {
  const groups = new Map()
  for (const dish of dishes) {
    if (!groups.has(dish.section)) groups.set(dish.section, [])
    groups.get(dish.section).push(dish)
  }
  return [...groups].map(([section, items]) => ({ section, items }))
}

export default function MenuList({ dishes, onSelect, countryFilter, onCountryFilterChange }) {
  const filteredDishes = countryFilter
    ? dishes.filter((dish) => dish.flags.includes(countryFilter))
    : dishes

  return (
    <main className="flex-1 w-full max-w-[42rem] mx-auto px-page-margin pt-xl pb-2xl">
      {/* Masthead */}
      <header className="mb-xl pb-lg border-b border-outline-variant text-center flex flex-col items-center">
        <div className="inline-flex flex-col items-center">
          <div className="flex items-center gap-xs text-on-surface-variant mb-xs">
            <span className="w-5 border-b border-outline-variant" aria-hidden="true" />
            <Icon name="skillet" className="text-label-sm" />
            <span className="w-5 border-b border-outline-variant" aria-hidden="true" />
          </div>
          <h1 className="font-logo text-display-lg-mobile desktop:text-display-lg text-on-surface tracking-wide leading-none">
            Kyle Cooks!
          </h1>
          <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest mt-xs">
            My Everyday Menu
          </span>
        </div>
      </header>

      {/* Dishes grouped by section */}
      <div className="flex flex-col gap-xl">
        <section aria-label="Filter dishes by country" className="-mx-page-margin px-page-margin">
          <h2 className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
            Filter by country
          </h2>
          <CountryCarousel
            countryFilter={countryFilter}
            onCountryFilterChange={(code) => onCountryFilterChange?.(code)}
          />
        </section>

        {filteredDishes.length > 0 ? (
          groupBySection(filteredDishes).map(({ section, items }) => (
            <section key={section}>
              <div className="flex items-center gap-md mb-sm">
                <h2 className="font-headline text-headline-md text-on-surface shrink-0">
                  {section}
                </h2>
                <span className="flex-1 border-b border-outline-variant" aria-hidden="true" />
              </div>

              <ul className="divide-y divide-outline-variant">
                {items.map((dish) => (
                  <li key={dish.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(dish.id)}
                      className="group w-full text-left flex items-center gap-sm py-md px-sm -mx-sm rounded-lg cursor-pointer transition-[background-color,transform] duration-200 hover:bg-surface-container-low active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <Thumb src={dish.photo} alt={dish.name} />
                      <div className="flex-1 min-w-0 flex flex-col gap-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <span className="font-title text-title-md text-on-surface">
                            {dish.name}
                          </span>
                          <Flags codes={dish.flags} label={dish.cuisine} small />
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {dish.blurb}
                        </p>
                      </div>
                      <Icon
                        name="chevron_right"
                        className="text-on-surface-variant shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))
        ) : (
          <p
            role="status"
            className="rounded-lg border border-outline-variant bg-surface-container-low px-lg py-xl text-center font-body text-body-md text-on-surface-variant"
          >
            No dishes from {FLAG_NAMES[countryFilter]} yet. Tap All to browse the full menu.
          </p>
        )}

      </div>
    </main>
  )
}
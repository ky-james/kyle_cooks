// Placeholder Pantry & Freezer screen (from the mockup). Move this into a data file
// once you start adding real recipes here.
const ITEMS = [
  {
    name: 'Homemade Breakfast Sausage',
    where: 'Freezer',
    description:
      'Sage, fennel, and maple pork patties—portioned in wax paper for 10-minute mornings.',
  },
  {
    name: 'Maple Pecan Granola',
    where: 'Pantry',
    description: 'Crisp rolled oats, toasted pecans, olive oil, and flaky sea salt.',
  },
]

export default function PantryView() {
  return (
    <main className="flex-1 w-full max-w-[42rem] mx-auto px-page-margin pt-xl pb-2xl">
      <header className="mb-xl">
        <h1 className="font-display text-display-lg-mobile desktop:text-display-lg text-on-surface text-balance">
          Pantry &amp; Freezer
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant mt-xs text-pretty">
          Make-ahead staples I keep stocked for busy weeknights.
        </p>
      </header>

      <div className="flex flex-col gap-md">
        {ITEMS.map((item) => (
          <article
            key={item.name}
            className="bg-surface-container-low border border-outline-variant rounded-md p-lg flex flex-col gap-sm"
          >
            <header className="flex items-baseline justify-between gap-sm">
              <h2 className="font-title text-title-md text-on-surface">{item.name}</h2>
              <span className="font-label text-label-sm text-on-surface-variant">{item.where}</span>
            </header>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {item.description}
            </p>
            <span className="font-label text-label-sm text-outline pt-xs">Recipe coming next</span>
          </article>
        ))}
      </div>
    </main>
  )
}
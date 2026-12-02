import Icon from './Icon.jsx'

const TABS = [
  { id: 'menu', label: 'Menu', icon: 'restaurant_menu' },
  { id: 'pantry', label: 'Pantry & Freezer', icon: 'kitchen' },
]

// Mobile: tab bar pinned to the bottom, active tab marked by a line on top.
// Desktop: the same tabs at the top of the page, marked by a line underneath.
export default function BottomNav({ active, onChange }) {
  return (
    <nav
      aria-label="Primary views"
      className="sticky bottom-0 z-20 order-last bg-surface border-t border-outline-variant px-page-margin desktop:top-0 desktop:bottom-auto desktop:order-first desktop:border-t-0 desktop:border-b desktop:bg-surface/95 desktop:backdrop-blur-md"
    >
      <div
        role="tablist"
        aria-label="Primary views"
        className="grid grid-cols-2 w-full desktop:max-w-[28rem] desktop:mx-auto"
      >
        {TABS.map((tab) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange?.(tab.id)}
              className={`flex items-center justify-center gap-xs py-md border-t-2 -mt-px desktop:border-t-0 desktop:mt-0 desktop:border-b-2 desktop:-mb-px font-label text-label-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                selected
                  ? 'border-primary text-on-surface'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name={tab.icon} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
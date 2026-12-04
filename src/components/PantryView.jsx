export default function PantryView() {
  return (
    <main className="flex-1 w-full max-w-[42rem] mx-auto px-page-margin pt-xl pb-2xl">
      <header className="mb-xl">
        <h1 className="font-display text-display-lg-mobile desktop:text-display-lg text-on-surface text-balance">
          Pantry &amp; Freezer
        </h1>
      </header>

      <p
        role="status"
        className="rounded-lg border border-outline-variant bg-surface-container-low px-lg py-2xl text-center font-title text-title-md text-on-surface-variant"
      >
        Coming soon
      </p>
    </main>
  )
}
// Class names are written out in full so Tailwind can find them.
const TASTES = {
  umami: { label: 'Umami', className: 'bg-taste-umami' },
  salty: { label: 'Salty', className: 'bg-taste-salty' },
  sour: { label: 'Sour', className: 'bg-taste-sour' },
  sweet: { label: 'Sweet', className: 'bg-taste-sweet' },
  bitter: { label: 'Bitter', className: 'bg-taste-bitter' },
}

export default function TastePill({ taste }) {
  const t = TASTES[taste]
  if (!t) return null
  return (
    <span
      className={`inline-flex items-center px-sm py-xs rounded-full text-on-taste font-label text-label-sm ${t.className}`}
    >
      {t.label}
    </span>
  )
}
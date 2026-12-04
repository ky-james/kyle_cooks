// Small flag icons used to show a dish's inspiration cuisine.
// Add more by adding a key here, then using it in a dish's `flags` list.

const FLAGS = {
  it: (
    <>
      <rect width="8" height="16" fill="#009246" />
      <rect x="8" width="8" height="16" fill="#FFFFFF" />
      <rect x="16" width="8" height="16" fill="#CE2B37" />
    </>
  ),
  fr: (
    <>
      <rect width="8" height="16" fill="#0055A4" />
      <rect x="8" width="8" height="16" fill="#FFFFFF" />
      <rect x="16" width="8" height="16" fill="#EF4135" />
    </>
  ),
  us: (
    <>
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="2.3" fill="#B22234" />
      <rect y="4.6" width="24" height="2.3" fill="#B22234" />
      <rect y="9.2" width="24" height="2.3" fill="#B22234" />
      <rect y="13.7" width="24" height="2.3" fill="#B22234" />
      <rect width="11" height="9.2" fill="#3C3B6E" />
    </>
  ),
  mx: (
    <>
      <rect width="8" height="16" fill="#006847" />
      <rect x="8" width="8" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="2" fill="#8C6D46" />
      <rect x="16" width="8" height="16" fill="#CE1126" />
    </>
  ),
  vn: (
    <>
      <rect width="24" height="16" fill="#DA251D" />
      <polygon
        points="12,3.5 13.3,7.2 17.2,7.2 14,9.5 15.2,13.2 12,11 8.8,13.2 10,9.5 6.8,7.2 10.7,7.2"
        fill="#FFFF00"
      />
    </>
  ),
  cn: (
    <>
      <rect width="24" height="16" fill="#DE2910" />
      <polygon
        points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.4 7,8.8 5,7.3 3,8.8 3.7,6.4 1.7,4.9 4.2,4.9"
        fill="#FFDE00"
      />
    </>
  ),
  jp: (
    <>
      <rect width="24" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
    </>
  ),
  gr: (
    <>
      <rect width="24" height="16" fill="#0D5EAF" />
      <rect y="2" width="24" height="2" fill="#FFFFFF" />
      <rect y="6" width="24" height="2" fill="#FFFFFF" />
      <rect y="10" width="24" height="2" fill="#FFFFFF" />
      <rect y="14" width="24" height="2" fill="#FFFFFF" />
      <rect width="10" height="9" fill="#0D5EAF" />
      <rect x="4" width="2" height="9" fill="#FFFFFF" />
      <rect y="3.5" width="10" height="2" fill="#FFFFFF" />
    </>
  ),
}

export function Flag({ code, small = false }) {
  const shapes = FLAGS[code]
  if (!shapes) return null
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${small ? 'w-4 h-3' : 'w-5 h-3.5'} rounded-sm border border-outline-variant`}
      aria-hidden="true"
    >
      {shapes}
    </svg>
  )
}

// `small` is the compact size used in the menu list.
export function Flags({ codes, label, small = false }) {
  return (
    <span className="inline-flex items-center gap-xs shrink-0" role="img" aria-label={label}>
      {codes.map((c) => (
        <Flag key={c} code={c} small={small} />
      ))}
    </span>
  )
}
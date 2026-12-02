// Inline SVG icons, so nothing has to download from Google Fonts.
// Usage is the same as before: <Icon name="chevron_right" className="..." />
// The icon is 1em wide, so text-size classes (text-title-md etc.) size it,
// and text colour classes colour it.

const PATHS = {
  arrow_back: <path d="M19 12H5M12 19l-7-7 7-7" />,
  chevron_right: <path d="M9 6l6 6-6 6" />,
  restaurant_menu: (
    <>
      <path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3Zm0 0v7" />
    </>
  ),
  kitchen: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M5 10h14M9 6v1.5M9 14v3" />
    </>
  ),
  photo_camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  skillet: (
    <>
      <circle cx="9" cy="13" r="6" />
      <path d="M15 11l7-5" />
    </>
  ),
}

export default function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block w-[1em] h-[1em] shrink-0 align-middle text-title-md ${className}`}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}

// Inline SVG flags: flag emoji don't render on Windows.
export default function Flag({ country, className = "h-3.5 w-5" }) {
  if (country === "US") {
    return (
      <svg viewBox="0 0 19 10" className={`${className} shrink-0 rounded-[2px]`} aria-hidden>
        <rect width="19" height="10" fill="#B22234" />
        {[1, 3, 5, 7, 9].map((y) => <rect key={y} y={(y * 10) / 13} width="19" height={10 / 13} fill="#fff" />)}
        <rect width="7.6" height={(10 * 7) / 13} fill="#3C3B6E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 30 20" className={`${className} shrink-0 rounded-[2px]`} aria-hidden>
      <rect width="30" height="20" fill="#01411C" />
      <rect width="7.5" height="20" fill="#fff" />
      <circle cx="19.5" cy="10" r="5.6" fill="#fff" />
      <circle cx="21" cy="8.8" r="5" fill="#01411C" />
      <polygon fill="#fff" points="22.6,6.3 23.2,7.9 24.9,7.9 23.5,8.9 24.1,10.5 22.6,9.5 21.2,10.5 21.8,8.9 20.4,7.9 22.1,7.9" />
    </svg>
  );
}

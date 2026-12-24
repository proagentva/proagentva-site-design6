// A stop for the travelling logo. `start` = where it appears (invisible).
export default function Dock({ size = 84, start = false, className = "" }) {
  return <span data-dock={start ? "start" : ""} data-size={size} className={`dock ${className}`} style={{ width: size, height: size }} aria-hidden />;
}

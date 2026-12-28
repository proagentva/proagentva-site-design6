import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, ClipboardCheck, Code2, MapPin, Pause, Play, Quote } from "lucide-react";

const ITEMS = [
  { Icon: ClipboardCheck, text: "Free operations audit for real estate businesses", to: "/free-audit" },
  { Icon: Building2, text: "16+ real estate companies", to: "/about" },
  { Icon: Quote, text: "“Much easier now.” Ryan Byrd, Executive Pro Home Buyers", to: "/results/executive-pro-home-buyers" },
  { Icon: Code2, text: "Custom apps built around your process", to: "/services/technology" },
  { Icon: MapPin, text: "Supporting teams in 10 states", to: "/about" },
];

// Slim moving bar above the menu. It pauses on hover and with the button.
export default function TopBar({ hidden }) {
  const [paused, setPaused] = useState(false);
  const row = (copy) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined}>
      {ITEMS.map(({ Icon, text, to }) => (
        <li key={text} className="shrink-0">
          <Link to={to} tabIndex={copy || hidden ? -1 : 0} className="flex min-h-[40px] items-center gap-2.5 whitespace-nowrap px-7 text-[15px] font-medium text-white/90 hover:text-white hover:underline sm:px-10">
            <Icon className="h-[17px] w-[17px] shrink-0 text-brand-orange" aria-hidden /> {text}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`topbar relative ${paused ? "paused" : ""}`}>
      <div className="overflow-hidden pr-12"><div className="topbar-track flex w-max">{row(false)}{row(true)}</div></div>
      <button type="button" tabIndex={hidden ? -1 : 0} onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the moving announcements" : "Pause the moving announcements"} className="absolute inset-y-0 right-0 grid w-12 place-items-center bg-coal-700 text-white">
        {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
      </button>
    </div>
  );
}

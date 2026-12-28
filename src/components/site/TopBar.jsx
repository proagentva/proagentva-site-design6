import { useState } from "react";
import { Link } from "react-router-dom";
import { Building2, MapPin, Pause, Play, Quote, ShieldCheck } from "lucide-react";

const ITEMS = [
  { Icon: ShieldCheck, text: "40 qualified leads per caller every month, or your money back", to: "/guarantee" },
  { Icon: Building2, text: "16+ real estate companies served", to: "/results" },
  { Icon: Quote, text: "“These guys are a blessing.” Simon Davey, Vista Property Solutions", to: "/results" },
  { Icon: MapPin, text: "Real estate teams in 10 states", to: "/about" },
];

// Slim moving bar above the menu. It pauses on hover and with the button.
export default function TopBar({ hidden }) {
  const [paused, setPaused] = useState(false);
  const row = (copy) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined}>
      {ITEMS.map(({ Icon, text, to }) => (
        <li key={text} className="shrink-0">
          <Link to={to} tabIndex={copy || hidden ? -1 : 0} className="flex min-h-[42px] items-center gap-2.5 whitespace-nowrap px-7 text-[15px] font-semibold hover:underline sm:px-10 sm:text-[16px]">
            <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden /> {text}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`topbar relative text-[#180800] ${paused ? "paused" : ""}`}>
      <div className="overflow-hidden pr-12"><div className="topbar-track flex w-max">{row(false)}{row(true)}</div></div>
      <button type="button" tabIndex={hidden ? -1 : 0} onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the moving announcements" : "Pause the moving announcements"} className="absolute inset-y-0 right-0 grid w-12 place-items-center bg-[#FF8A50]">
        {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
      </button>
    </div>
  );
}

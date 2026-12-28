import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { US_PHONE } from "@/lib/contact";

// Always-visible actions on phones.
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_1fr] gap-3 border-t border-white/15 bg-coal-950 p-3 lg:hidden">
      <a href={`tel:${US_PHONE.tel}`} className="btn btn-ghost px-5" aria-label={`Call ${US_PHONE.display}`}><Phone className="h-5 w-5" /> Call</a>
      <Link to="/free-audit" className="btn btn-primary">Free operations audit</Link>
    </div>
  );
}

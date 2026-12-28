import { Link } from "react-router-dom";
import { Calculator, Code2, LayoutDashboard } from "lucide-react";
import Reveal from "../site/Reveal";
import { APPS } from "@/content/tools";

const ICONS = { "Get ARV": Calculator, "CRM Pro": LayoutDashboard };

// Two of our own products, and custom work, which is a separate thing.
export default function OurApps() {
  return (
    <Reveal className="apps-panel">
      <div className="relative grid gap-10 rounded-[22px] bg-[linear-gradient(150deg,#232323,#121212_65%)] p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:p-12">
        <div>
          <Code2 className="h-9 w-9 text-brand-orange" aria-hidden />
          <h3 className="mt-4 text-[32px] leading-tight sm:text-[38px]">No tool fits? We build one that does.</h3>
          <p className="mt-4 text-soft">Internal apps, client portals, dashboards and automations, designed around your process and maintained after launch.</p>
          <Link to="/services/technology" className="btn btn-ghost mt-7">Explore Technology</Link>
        </div>
        <div>
          <p className="text-[20px] font-bold">We've built our own products too</p>
          <p className="text-soft">Made by Pro Agent VA. Free to use while you work with us.</p>
          <ul className="mt-5 grid gap-4">
            {APPS.map(({ name, text }) => {
              const Icon = ICONS[name];
              return <li key={name} className="glass flex items-center gap-5 p-5 sm:p-6"><span className="icon-tile h-14 w-14"><Icon className="h-7 w-7" aria-hidden /></span><span><span className="block text-[25px] font-extrabold leading-tight tracking-[-0.03em]">{name}</span><span className="mt-1 block text-[17px] leading-snug text-soft">{text}</span></span></li>;
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

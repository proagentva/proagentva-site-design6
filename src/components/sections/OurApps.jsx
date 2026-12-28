import { Link } from "react-router-dom";
import Reveal from "../site/Reveal";
import { PhBlock } from "../site/Ph";
import { APPS } from "@/content/tools";

// Our own apps, shown large under the tools circle on the homepage.
export default function OurApps() {
  return (
    <Reveal className="apps-panel">
      <div className="relative rounded-[22px] bg-[linear-gradient(150deg,#232323,#121212_65%)] p-6 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="h-section">And we offer our own apps too.</h3>
            <p className="lead mt-4 text-soft">Made by Pro Agent VA for our clients. Free to use while you work with us.</p>
          </div>
          <Link to="/tools#our-apps" className="btn btn-primary">See our apps</Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {APPS.map(([name, text]) => (
            <Link key={name} to="/tools#our-apps" className="glass group flex flex-col items-start gap-6 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand-orange/70 sm:flex-row sm:items-center sm:p-7">
              <PhBlock label={`${name} logo`} className="h-[120px] w-[120px] shrink-0 !p-3" />
              <span><span className="block text-[30px] font-extrabold tracking-[-0.03em]">{name}</span><span className="mt-1.5 block text-soft">{text}</span></span>
            </Link>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

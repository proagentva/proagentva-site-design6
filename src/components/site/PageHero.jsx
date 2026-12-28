import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import skyline from "@/assets/brand/skyline.webp";
import Reveal from "./Reveal";

// Dark header with the skyline, used at the top of inner pages.
export default function PageHero({ title, sub, crumb, children }) {
  return (
    <section className="bg-deep relative isolate overflow-hidden pb-14 pt-40 sm:pb-20 sm:pt-48">
      <img src={skyline} alt="" width="1600" height="900" className="absolute inset-0 -z-10 h-full w-full object-cover object-right-bottom opacity-60 [mask-image:linear-gradient(90deg,transparent_20%,#000_75%)]" />
      <div className="wrap">
        <Reveal className="max-w-3xl">
          {crumb && <Link to={crumb[1]} className="mb-5 inline-flex min-h-[32px] items-center gap-1.5 text-[16px] font-semibold text-brand-amber hover:text-white"><ChevronLeft className="h-4 w-4" aria-hidden />{crumb[0]}</Link>}
          <h1 className="h-display">{title}</h1>
          {sub && <p className="lead mt-6 max-w-2xl text-soft">{sub}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

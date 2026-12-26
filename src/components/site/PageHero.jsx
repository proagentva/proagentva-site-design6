import skyline from "@/assets/brand/skyline.webp";
import Reveal from "./Reveal";

// Dark header with the skyline, used at the top of inner pages.
export default function PageHero({ title, sub, children }) {
  return (
    <section className="bg-deep relative isolate overflow-hidden pb-16 pt-44 sm:pb-20 sm:pt-52">
      <img src={skyline} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-right-bottom opacity-60 [mask-image:linear-gradient(90deg,transparent_20%,#000_75%)]" />
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <h1 className="h-display">{title}</h1>
          {sub && <p className="lead mt-6 max-w-2xl text-soft">{sub}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

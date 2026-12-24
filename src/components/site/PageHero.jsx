import Reveal from "./Reveal";

// Dark gradient header used at the top of inner pages.
export default function PageHero({ kicker, title, sub, children }) {
  return (
    <section className="bg-deep relative overflow-hidden pb-20 pt-40 sm:pt-44">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          {kicker && <p className="mb-4 text-[16px] font-semibold text-brand-amber">{kicker}</p>}
          <h1 className="h-display">{title}</h1>
          {sub && <p className="lead mt-6 max-w-2xl text-soft">{sub}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

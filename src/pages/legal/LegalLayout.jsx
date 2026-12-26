import PageHero from "@/components/site/PageHero";

export default function LegalLayout({ title, updated, children }) {
  return (
    <>
      <PageHero title={title} sub={updated ? `Last updated ${updated}` : undefined} />
      <section className="bg-light py-16 sm:py-20"><div className="wrap"><div className="grid max-w-3xl gap-5">{children}</div></div></section>
    </>
  );
}
export function LegalSection({ heading, children }) {
  return <div className="grid gap-4 pt-6"><h2 className="text-[26px] text-coal-900">{heading}</h2>{children}</div>;
}
export function LegalList({ items }) {
  return <ul className="grid list-disc gap-2 pl-6 marker:text-brand-rust">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

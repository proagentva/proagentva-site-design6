import Reveal from "../site/Reveal";

export default function LogoWall() {
  return (
    <section className="bg-light py-16">
      <div className="wrap">
        <Reveal className="flex flex-col items-center gap-8">
          <p className="text-center text-[17px] font-semibold text-body-muted">Trusted by real estate teams across the U.S.</p>
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex h-20 items-center justify-center rounded-2xl border-2 border-dashed border-[#FF8A1F]/70 bg-[#FF8A1F]/5 text-[14px] font-semibold text-[#C2410C]">
                Client logo {i + 1}
              </div>
            ))}
          </div>
          <p className="text-[14px] text-body-muted">Placeholder — client logos go here once each client approves.</p>
        </Reveal>
      </div>
    </section>
  );
}

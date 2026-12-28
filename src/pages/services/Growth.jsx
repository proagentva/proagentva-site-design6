import SectionHead from "@/components/site/SectionHead";
import Reveal from "@/components/site/Reveal";
import ServicePage from "./ServicePage";

const Bar = ({ w, c = "bg-black/15", h = "h-2.5" }) => <span className={`block rounded-full ${c} ${h}`} style={{ width: w }} />;

function GenericSite() {
  return (
    <div className="overflow-hidden rounded-xl border border-mist-200 bg-white" aria-hidden>
      <div className="flex items-center justify-between bg-[#8C9A8E] px-4 py-3 text-[14px] font-bold text-white">Cash Home Buyers <span className="flex w-24 gap-1.5"><Bar w="33%" c="bg-white/60" /><Bar w="33%" c="bg-white/60" /><Bar w="33%" c="bg-white/60" /></span></div>
      <div className="grid gap-3 bg-[#D9DED9] px-6 py-9 text-center text-[#3D4A40]">
        <p className="text-[24px] font-bold leading-tight">We Buy Houses Fast!</p><p className="text-[16px]">Any condition. Any situation.</p>
        <span className="mx-auto grid w-full max-w-[230px] gap-2 rounded bg-white p-3"><Bar w="100%" h="h-6" /><Bar w="100%" h="h-6" /><span className="rounded bg-[#8C9A8E] py-1.5 text-[14px] font-bold text-white">Get Cash Offer</span></span>
      </div>
      <div className="grid grid-cols-3 gap-4 p-5">{[1, 2, 3].map((i) => <span key={i} className="grid justify-items-center gap-2"><span className="h-9 w-9 rounded-full bg-black/10" /><Bar w="80%" /><Bar w="60%" /></span>)}</div>
    </div>
  );
}

function CustomSite() {
  return (
    <div className="overflow-hidden rounded-xl bg-coal-900 text-white shadow-2xl" aria-hidden>
      <div className="flex items-center justify-between px-5 py-3.5 text-[14px] font-bold">Your brand <span className="rounded-md bg-brand-orange px-2.5 py-1 text-[#180800]">Call now</span></div>
      <div className="grid gap-4 px-5 pb-6 pt-3">
        <p className="text-[27px] font-extrabold leading-[1.08] tracking-[-0.03em]">Selling a house in Towson? <span className="text-brand-orange">Here's what yours is worth today.</span></p>
        <span className="flex gap-2 rounded-lg bg-white p-1.5 text-[15px] text-body-muted"><span className="flex-1 px-2 py-2">Street address</span><span className="rounded-md bg-brand-orange px-3 py-2 font-bold text-[#180800]">See my offer</span></span>
        <span className="grid grid-cols-3 gap-2.5 text-[14px] leading-snug text-soft"><span className="border-t border-white/25 pt-2">Local sales nearby</span><span className="border-t border-white/25 pt-2">Real seller videos</span><span className="border-t border-white/25 pt-2">Offer in 3 steps</span></span>
      </div>
    </div>
  );
}

export default function Growth() {
  return (
    <ServicePage slug="growth" cta={{ title: "See what your marketing is missing." }}>
      <section className="bg-mist section !pb-0">
        <div className="wrap">
          <SectionHead title="Your site looks like every other buyer’s." sub="So sellers compare you on price alone. We give them a reason to call you first." />
          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <Reveal><p className="mb-4 text-[20px] font-bold text-coal-900">What sellers see everywhere</p><GenericSite /></Reveal>
            <Reveal delay={80}><p className="mb-4 text-[20px] font-bold text-brand-rust">What they could see from you</p><CustomSite /></Reveal>
          </div>
          <p className="mt-5 text-[16px] text-body-muted">Example designs.</p>
        </div>
      </section>
    </ServicePage>
  );
}

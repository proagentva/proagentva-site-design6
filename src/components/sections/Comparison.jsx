import { Check, Minus, X } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

const Y = () => <Check className="mx-auto h-6 w-6 text-green-600" aria-label="Yes" />;
const N = () => <X className="mx-auto h-6 w-6 text-red-500" aria-label="No" />;
const S = () => <Minus className="mx-auto h-6 w-6 text-amber-500" aria-label="Sometimes" />;

const ROWS = [
  ["Monthly cost", "$3,100–4,300+ per person", "Varies, often hourly", <Ph key="p">price</Ph>],
  ["Time to start", "4–8 weeks to hire", "1–2 weeks", <Ph key="p">days</Ph>],
  ["Trained on real estate", <S key="s" />, <S key="s" />, <Y key="y" />],
  ["Cover when someone is sick or quits", <N key="n" />, <N key="n" />, <Y key="y" />],
  ["Calls reviewed for quality", "If you do it", <N key="n" />, <Y key="y" />],
  ["Weekly results report", "If you build it", <N key="n" />, <Y key="y" />],
  ["Marketing and back office too", <N key="n" />, <N key="n" />, <Y key="y" />],
  ["Custom tools built for you", <N key="n" />, <N key="n" />, <Y key="y" />],
  ["Accountable for the numbers", <S key="s" />, <N key="n" />, <Y key="y" />],
];

export default function Comparison() {
  return (
    <section className="bg-light py-24">
      <div className="wrap">
        <SectionHead center kicker="Compare" title="In-house, freelancer, or an operations team?" />
        <div className="mt-10 grid gap-3 md:hidden">
          {ROWS.map(([f, a, b, c], i) => (
            <Reveal key={i} className="card p-5">
              <p className="text-[18px] font-bold text-navy-900">{f}</p>
              <dl className="mt-3 grid gap-2 text-[16px]">
                {[["In-house hire", a], ["Freelancer", b], ["ProAgent VA", c]].map(([k, v]) => (
                  <div key={k} className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 ${k === "ProAgent VA" ? "bg-[#EEF3FF] font-semibold text-navy-900" : "text-body-muted"}`}>
                    <dt>{k}</dt><dd className="text-right [&_svg]:mx-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <Reveal className="card mt-12 hidden overflow-x-auto p-0 md:block">
          <table className="w-full min-w-[720px] border-collapse text-left text-[17px]">
            <thead>
              <tr>
                <th className="w-[34%] p-5" scope="col"><span className="sr-only">Feature</span></th>
                <th className="p-5 text-center font-bold text-navy-900" scope="col">In-house hire</th>
                <th className="p-5 text-center font-bold text-navy-900" scope="col">Freelancer</th>
                <th className="rounded-t-3xl p-5 text-center font-bold text-white" scope="col" style={{ background: "linear-gradient(160deg,#0F1D4A,#1E3A8A)" }}>ProAgent VA</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([f, a, b, c], i) => (
                <tr key={i} className="border-t border-mist-200">
                  <th scope="row" className="p-5 font-semibold text-navy-900">{f}</th>
                  <td className="p-5 text-center text-body-muted">{a}</td>
                  <td className="p-5 text-center text-body-muted">{b}</td>
                  <td className="bg-[#EEF3FF] p-5 text-center font-semibold text-navy-900">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

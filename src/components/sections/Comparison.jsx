import { Check, Minus, X } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import { Ph } from "../site/Ph";

const Y = () => <Check className="mx-auto h-6 w-6 text-green-700" aria-label="Yes" />;
const N = () => <X className="mx-auto h-6 w-6 text-red-700" aria-label="No" />;
const S = () => <Minus className="mx-auto h-6 w-6 text-amber-700" aria-label="Sometimes" />;

const ROWS = [
  ["Monthly cost", "$3,100–4,300+ per person", "Varies, often hourly", <Ph key="p">price</Ph>],
  ["Hiring and training", "You do it", "You do it", "We do it"],
  ["Trained on real estate", <S key="s" />, <S key="s" />, <Y key="y" />],
  ["Cover when someone is sick or quits", <N key="n" />, <N key="n" />, <Y key="y" />],
  ["Quality checks", "You do them", "You do them", "We do them"],
  ["Weekly results report", "If you build it", <S key="s" />, <Y key="y" />],
  ["Marketing and back office too", "More hires", "More freelancers", <Y key="y" />],
  ["Custom apps", <S key="s" />, <S key="s" />, <Y key="y" />],
  ["Money-back guarantee on calling", <N key="n" />, <S key="s" />, <Y key="y" />],
];

export default function Comparison() {
  return (
    <section className="bg-light py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title="In-house, freelancer or ProAgent VA?" />
        <div className="mt-10 grid gap-3 md:hidden">
          {ROWS.map(([f, a, b, c], i) => (
            <Reveal key={i} className="card p-5">
              <p className="text-[18px] font-bold text-coal-900">{f}</p>
              <dl className="mt-3 grid gap-2 text-[16px]">
                {[["In-house hire", a], ["Freelancer", b], ["ProAgent VA", c]].map(([k, v]) => (
                  <div key={k} className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 ${k === "ProAgent VA" ? "bg-[#FFF1EA] font-semibold text-coal-900" : "text-body-muted"}`}>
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
                <th className="p-5 text-center font-bold text-coal-900" scope="col">In-house hire</th>
                <th className="p-5 text-center font-bold text-coal-900" scope="col">Freelancer</th>
                <th className="p-5 text-center font-bold text-white" scope="col" style={{ background: "linear-gradient(160deg,#262626,#0F0F0F)" }}>ProAgent VA</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([f, a, b, c], i) => (
                <tr key={i} className="border-t border-mist-200">
                  <th scope="row" className="p-5 font-semibold text-coal-900">{f}</th>
                  <td className="p-5 text-center text-body-muted">{a}</td>
                  <td className="p-5 text-center text-body-muted">{b}</td>
                  <td className="bg-[#FFF1EA] p-5 text-center font-semibold text-coal-900">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

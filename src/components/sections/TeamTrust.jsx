import { LockKeyhole } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";
import SocialIcon from "../site/SocialIcon";
import { SECURITY, TEAM } from "@/content/proof";
import saif from "@/assets/team/saif-headshot.webp";

export default function TeamTrust({ title = "Know who's running your operation." }) {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title={title} />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="card grid overflow-hidden items-center gap-2 p-7 sm:grid-cols-[auto_1fr] sm:gap-9 sm:p-9">
            <div className="founder mx-auto">
              <span className="founder-ring" aria-hidden />
              <img src={saif} alt="Saif Shah" width="560" height="560" loading="lazy" />
              <span className="founder-shadow" aria-hidden />
            </div>
            <div>
              <blockquote className="text-[20px] leading-relaxed text-coal-900">“Having worked across 16+ real estate companies, I saw the same gap everywhere — teams still running the old way while AI was changing the game daily — so I built ProAgent VA to bring automation and granular data analysis into every process, because you can't fix what you can't see.”</blockquote>
              <p className="mt-5 font-bold text-coal-900">Saif Shah<span className="block font-normal text-body-muted">Founder & CEO</span></p>
              <a href="https://www.linkedin.com/in/saifshah24/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-coal-900 hover:text-[#0A66C2]"><SocialIcon name="LinkedIn" className="h-8 w-8 text-[#0A66C2]" /> Connect with Saif</a>
            </div>
          </Reveal>
          <Reveal delay={80} className="bg-deep-alt rounded-2xl p-7 sm:p-8">
            <LockKeyhole className="h-9 w-9 text-brand-orange" aria-hidden />
            <h3 className="mt-4 text-[26px]">Your data stays yours</h3>
            <ul className="mt-5 grid gap-3.5">{SECURITY.map((x) => <li key={x} className="border-t border-white/15 pt-3.5 text-soft">{x}</li>)}</ul>
          </Reveal>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <li key={m.name}>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-coal-900 text-[18px] font-bold text-white" aria-hidden>{m.name.split(" ").filter((_, i, a) => i === 0 || i === a.length - 1).map((w) => w[0]).join("")}</span>
              <p className="mt-3 text-[19px] font-bold text-coal-900">{m.name}</p>
              <p className="text-[16px] font-semibold text-brand-rust">{m.role}</p>
              <p className="mt-1.5 text-[17px] text-body-muted">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

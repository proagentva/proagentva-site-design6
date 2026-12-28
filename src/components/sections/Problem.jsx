import { CircleDollarSign, EyeOff, Hourglass, PhoneMissed, Repeat, Unplug } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Reveal from "../site/Reveal";

const PROBLEMS = [
  [PhoneMissed, "Missed leads", "A seller calls while you're on another call. They try the next buyer on their list."],
  [Repeat, "Follow-up that depends on memory", "The first call happens. The second and third depend on who remembers."],
  [Hourglass, "Slow manual work", "Your best people copy details between screens when they could be talking to sellers."],
  [Unplug, "Software that doesn't connect", "The CRM, the dialer and the spreadsheet each tell a different story."],
  [CircleDollarSign, "Rising cost per deal", "You buy more leads while the ones you already paid for go cold."],
  [EyeOff, "No clear owner, no clear numbers", "You find out something slipped after the deal is gone."],
];

export default function Problem() {
  return (
    <section className="bg-mist section">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <SectionHead className="self-start lg:sticky lg:top-28" title="Deals rarely disappear all at once." sub="They slip away in small gaps between people, tools and follow-ups. See how many of these sound familiar." />
        <Reveal as="ul" className="grid gap-x-10 sm:grid-cols-2">
          {PROBLEMS.map(([Icon, t, d]) => (
            <li key={t} className="grid grid-cols-[28px_1fr] gap-x-4 border-t border-[#D3D3CF] py-5 sm:block sm:py-7">
              <Icon className="h-7 w-7 text-brand-rust" aria-hidden />
              <h3 className="text-[21px] sm:mt-3.5 sm:text-[22px] leading-tight text-coal-900">{t}</h3>
              <p className="col-start-2 mt-1.5 text-body-muted sm:mt-2">{d}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

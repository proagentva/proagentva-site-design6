import { useState } from "react";
import { Bot, UserRound } from "lucide-react";
import SectionHead from "../site/SectionHead";
import Handshake from "./Handshake";

// Each line pairs what AI does with what our people do next.
const PAIRS = [
  ["Replies to new leads in seconds", "Call and talk to every seller"],
  ["Puts the best leads first", "Ask the right questions and listen"],
  ["Writes up the call for your CRM", "Check what AI wrote before it's saved"],
  ["Keeps your numbers up to date", "Answer to you for those numbers"],
];

export default function HumanAI() {
  const [met, setMet] = useState(false);
  return (
    <section className="bg-light overflow-hidden py-20 sm:py-24">
      <div className="wrap"><SectionHead title="AI finds the next call. Our people make it." sub="AI does the fast, repetitive work. Trained people do the talking and own the result." /></div>
      <Handshake onMet={setMet} />
      <div className={`wrap sync ${met ? "on" : ""}`}>
        <div className="sync-head">
          <h3><Bot className="h-7 w-7" aria-hidden /> What AI does</h3>
          <h3><UserRound className="h-7 w-7" aria-hidden /> What our people do</h3>
        </div>
        <ul className="mt-4 grid gap-3">
          {PAIRS.map(([a, b], i) => (
            <li key={a} className="sync-row" style={{ "--i": i }}>
              <span className="sync-ai"><span className="sr-only">AI: </span>{a}</span>
              <span className="sync-link" aria-hidden />
              <span className="sync-us"><span className="sr-only">Our people: </span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { CTA } from "@/lib/contact";

export default function CtaBand({ title = "Find out where your deals are leaking.", sub = "We'll review how your business runs today and show you what to fix first." }) {
  return (
    <section className="bg-deep section">
      <Reveal className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl"><h2 className="h-section">{title}</h2><p className="lead mt-4 text-soft">{sub}</p></div>
        <Link to="/free-audit" className="btn btn-primary shrink-0">{CTA}</Link>
      </Reveal>
    </section>
  );
}

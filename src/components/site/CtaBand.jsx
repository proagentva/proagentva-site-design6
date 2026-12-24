import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBand({ title = "See where your operation is leaking.", sub = "A free operations audit: 30 minutes, your numbers, a clear plan. No pitch." }) {
  return (
    <section className="bg-light py-20">
      <div className="wrap">
        <Reveal className="bg-deep-alt relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12">
          <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
          <p className="lead mx-auto mt-4 max-w-2xl text-soft">{sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/free-audit" className="btn btn-primary">Get your free audit <ArrowRight className="h-5 w-5" /></Link>
            <Link to="/results" className="btn btn-ghost">See results</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

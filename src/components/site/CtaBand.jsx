import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CtaBand({ title = "Find out where your deals are leaking.", sub = "Get a free operations audit and a written plan you keep." }) {
  return (
    <section className="bg-deep py-20">
      <Reveal className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl"><h2 className="h-section">{title}</h2><p className="lead mt-4 text-soft">{sub}</p></div>
        <Link to="/free-audit" className="btn btn-primary shrink-0">Get your free audit</Link>
      </Reveal>
    </section>
  );
}

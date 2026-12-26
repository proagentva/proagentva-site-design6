import { Link } from "react-router-dom";
import PageShell from "@/components/site/PageShell";
import usePageMeta from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({ title: "Page not found | Pro Agent VA Services", description: "This page doesn't exist.", path: "/404" });
  return (
    <PageShell>
      <section className="bg-deep grid min-h-[80vh] place-items-center pt-32">
        <div className="wrap text-center">
          <p className="text-[90px] font-extrabold leading-none text-brand-orange">404</p>
          <h1 className="mt-4 text-[34px]">This page doesn't exist.</h1>
          <p className="mt-3 text-soft">It may have moved. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary">Go home</Link>
            <Link to="/free-audit" className="btn btn-ghost">Free audit</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

import { toolColor } from "@/content/tools";

// Stand-in for a tool's logo until real logo files are supplied.
export default function ToolBadge({ name, size = "md", className = "" }) {
  const c = toolColor(name);
  const big = size === "lg";
  const sm = size === "sm";
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-2xl bg-white font-semibold text-coal-900 shadow-[0_10px_30px_-12px_rgba(0,0,0,.45)] ${big ? "gap-2.5 px-4 py-3 text-[16px]" : sm ? "gap-1.5 rounded-xl px-2 py-1.5 text-[12.5px]" : "gap-2.5 px-3 py-2 text-[14.5px]"} ${className}`}>
      <span className={`grid shrink-0 place-items-center rounded-lg text-white ${big ? "h-8 w-8 text-[14px]" : sm ? "h-5 w-5 rounded-md text-[10px]" : "h-7 w-7 text-[12.5px]"}`} style={{ background: `linear-gradient(135deg, ${c}, ${c}cc)` }} aria-hidden>
        {name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
      </span>
      {name}
    </span>
  );
}

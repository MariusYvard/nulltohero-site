const corrections = [
  { check: "Body text", before: "13 px", after: "16 px" },
  { check: "Keyboard focus", before: "Missing", after: "Visible" },
];

export function CorrectionReport({ interactive = true }: { interactive?: boolean }) {
  return (
    <figure className="w-full overflow-hidden rounded-xl border border-line bg-paper-dim text-left text-ink">
      <figcaption className="border-b border-line px-5 py-5 sm:px-7 sm:py-7">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-red">Correction report</p>
        <p className="mt-2 text-[clamp(1.55rem,4vw,2.7rem)] leading-[1.05] font-black tracking-tight">
          What the audit changed
        </p>
      </figcaption>
      <table className="w-full table-fixed text-sm sm:text-base">
        <thead className="text-xs text-ink-faint sm:text-sm">
          <tr>
            <th scope="col" className="w-[43%] px-4 py-3 text-left font-medium sm:px-7">Finding</th>
            <th scope="col" className="px-2 py-3 text-left font-medium sm:px-5">Before</th>
            <th scope="col" className="bg-paper-high px-3 py-3 text-left font-medium text-ink sm:px-5">After</th>
          </tr>
        </thead>
        <tbody>
          {corrections.map(({ check, before, after }) => (
            <tr key={check} className="border-t border-line">
              <th scope="row" className="px-4 py-3.5 text-left leading-tight font-bold sm:px-7 sm:py-5">{check}</th>
              <td className="px-2 py-3.5 font-mono text-ink-soft sm:px-5">{before}</td>
              <td className="bg-paper-high px-3 py-3.5 font-mono font-bold text-ink sm:px-5">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div inert={!interactive} className="border-t border-line px-4 py-3.5 sm:px-7 sm:py-5">
        <a href="#install" className="inline-flex min-h-11 items-center rounded-md bg-red-solid px-4 text-base font-bold text-white hover:bg-red-deep">
          Install NullToHero
        </a>
      </div>
    </figure>
  );
}

export function StaticShowcase() {
  return (
    <section
      data-story-mode="static"
      data-scroll-state="static"
      aria-labelledby="static-showcase-title"
      className="hidden border-b border-line bg-paper px-5 pt-28 pb-12 motion-reduce:block sm:px-8 sm:pt-36 sm:pb-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h1 id="static-showcase-title" className="max-w-[13ch] text-[clamp(2.4rem,6vw,4.7rem)] leading-[0.99] font-black tracking-tight">
            See what the audit changes.
          </h1>
          <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            NullToHero helps Claude design and audit websites. This sample report shows two findings and their fixes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/journey/" className="inline-flex min-h-11 items-center rounded-md border border-line px-4 font-bold text-ink hover:bg-paper-high">
              Read the walkthrough
            </a>
          </div>
        </div>
        <CorrectionReport />
        <div className="lg:col-span-2"><StaticProof /></div>
      </div>
    </section>
  );
}
import { StaticProof } from "@/components/ShowcaseFilm";

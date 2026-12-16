"use client";

import { motion, useMotionTemplate, useTransform, type MotionValue } from "motion/react";
import "./showcase-film.css";

export type ProofPhase = "before" | "compare" | "after";

const phaseLabel: Record<ProofPhase, string> = {
  before: "Before",
  compare: "Comparing",
  after: "After",
};

function ProofSpecimen({ corrected, interactive = false }: { corrected: boolean; interactive?: boolean }) {
  const action = <>Install NullToHero <span aria-hidden="true">↗</span></>;
  return (
    <div className={corrected ? "proof-specimen proof-specimen--after" : "proof-specimen proof-specimen--before"} aria-hidden={!interactive}>
      <div className="proof-sample-nav">
        <span>NullToHero<span className="proof-sample-dot">.</span></span>
        <span>Design &amp; review</span>
      </div>
      <div className="proof-sample-copy">
        <p className="proof-sample-kicker">A website walkthrough</p>
        <p className="proof-sample-title">Make the page<br />earn its place.</p>
        <p className="proof-sample-body">Design, audit, and improve your website with Claude.</p>
        {interactive ? <a className="proof-sample-action" href="#install">{action}</a> : <span className="proof-sample-action">{action}</span>}
      </div>
      <div className="proof-sample-geometry">
        <span /><span /><span />
      </div>
    </div>
  );
}

export function StaticProof() {
  return (
    <figure className="proof-static-comparison" aria-label="Sample page before and after the fixes">
      {[false, true].map(corrected => (
        <div key={String(corrected)} className="proof-film-window">
          <div className="proof-film-chrome">{corrected ? "After" : "Before"}</div>
          <div className="proof-sample"><ProofSpecimen corrected={corrected} /></div>
        </div>
      ))}
    </figure>
  );
}

export function ShowcaseFilm({ reveal, phase }: { reveal: MotionValue<number>; phase: ProofPhase }) {
  const sweep = useTransform(reveal, [0, 1], [0, 100]);
  const right = useTransform(sweep, value => 100 - value);
  const clip = useMotionTemplate`inset(0 ${right}% 0 0)`;
  const lineLeft = useMotionTemplate`${sweep}%`;
  const lineOpacity = useTransform(reveal, [0, 0.025, 0.975, 1], [0, 1, 1, 0]);
  const depth = useTransform(reveal, [0, 1], [-18, 18]);
  const revealPercent = useTransform(sweep, value => Math.round(value));

  return (
    <div className="proof-film" data-proof-phase={phase}>
      <motion.div className="proof-film-grid" style={{ y: depth }} aria-hidden="true" />
      <div className="proof-film-layout">
        <div className="proof-film-intro">
          <p className="proof-film-label">From finding to fix</p>
          <h2 className="proof-film-title">Watch the<br className="proof-film-break" /> fixes land.</h2>
          <p className="proof-film-instruction">Scroll to run the correction across the same page.</p>
        </div>

        <figure className="proof-film-window" aria-label="Visual comparison of a sample page before and after correction">
          <figcaption className="proof-film-chrome">
            <span>Sample page</span>
            <span className="proof-film-status">{phaseLabel[phase]}</span>
          </figcaption>
          <div className="proof-sample">
            <ProofSpecimen corrected={false} />
            <motion.div className="proof-sample-reveal" style={{ clipPath: clip }}>
              <ProofSpecimen corrected interactive={phase === "after"} />
            </motion.div>
            <motion.div className="proof-sample-beam" style={{ left: lineLeft, opacity: lineOpacity }} />
            <div className="proof-sample-labels" aria-hidden="true">
              <span className="proof-sample-label--after">After</span>
              <span className="proof-sample-label--before">Before</span>
            </div>
          </div>
          <div className="proof-film-progress" aria-hidden="true">
            <motion.div style={{ scaleX: reveal }} />
          </div>
          <motion.span className="sr-only" data-proof-progress aria-hidden="true">{revealPercent}</motion.span>
        </figure>

        <dl className="proof-film-findings" aria-label="Findings and corrections shown in the sample">
          <div className="proof-film-finding">
            <dt>Body text</dt>
            <dd><span className="proof-value-before">13 px</span><span aria-hidden="true">→</span><span className="proof-value-after">16 px</span></dd>
          </div>
          <div className="proof-film-finding">
            <dt>Keyboard focus</dt>
            <dd><span className="proof-value-before">Hidden</span><span aria-hidden="true">→</span><span className="proof-value-after">Visible</span></dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

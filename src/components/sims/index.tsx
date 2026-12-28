"use client";
import dynamic from "next/dynamic";
import { Lucide } from "../icons";

// The simulators a note can hold. The names are the ones in the CMS's lib/validate.mjs (SIMULATORS); each group is
// only downloaded by lessons that use it.
const matter = () => import("./matter");
const atoms = () => import("./atoms");
const amounts = () => import("./amounts");
const reactions = () => import("./reactions");
const analysis = () => import("./analysis");
const SIMS: Record<string, { title: string; View: React.ComponentType }> = {
  states: { title: "Solids, liquids and gases", View: dynamic(() => matter().then((m) => m.States)) },
  "gas-pressure": { title: "Gas in a container", View: dynamic(() => matter().then((m) => m.Gas)) },
  diffusion: { title: "Gas race", View: dynamic(() => matter().then((m) => m.Diffusion)) },
  alloy: { title: "Pure metal or alloy?", View: dynamic(() => matter().then((m) => m.Alloy)) },
  atom: { title: "Build an atom", View: dynamic(() => atoms().then((m) => m.Atom)) },
  ionic: { title: "Make an ionic compound", View: dynamic(() => atoms().then((m) => m.Ionic)) },
  molecule: { title: "Build an organic molecule", View: dynamic(() => atoms().then((m) => m.Molecule)) },
  balance: { title: "Balance the equation", View: dynamic(() => amounts().then((m) => m.Balance)) },
  moles: { title: "Mass, moles and particles", View: dynamic(() => amounts().then((m) => m.Moles)) },
  limiting: { title: "Which reactant runs out?", View: dynamic(() => amounts().then((m) => m.Limiting)) },
  electrolysis: { title: "Electrolysis cell", View: dynamic(() => reactions().then((m) => m.Electrolysis)) },
  energy: { title: "Reaction pathway diagram", View: dynamic(() => reactions().then((m) => m.Energy)) },
  rates: { title: "Marble and acid", View: dynamic(() => reactions().then((m) => m.Rates)) },
  collisions: { title: "Colliding particles", View: dynamic(() => reactions().then((m) => m.Collisions)) },
  equilibrium: { title: "Shift the equilibrium", View: dynamic(() => reactions().then((m) => m.Equilibrium)) },
  haber: { title: "Run a Haber process plant", View: dynamic(() => reactions().then((m) => m.Haber)) },
  titration: { title: "Titration", View: dynamic(() => reactions().then((m) => m.Titration)) },
  "displacement-metals": { title: "Metal displacement", View: dynamic(() => reactions().then((m) => m.DisplaceMetals)) },
  "displacement-halogens": { title: "Halogen displacement", View: dynamic(() => reactions().then((m) => m.DisplaceHalogens)) },
  "petroleum-column": { title: "Fractionating column", View: dynamic(() => reactions().then((m) => m.Column)) },
  chromatography: { title: "Run a chromatogram", View: dynamic(() => analysis().then((m) => m.Chromatography)) },
  ions: { title: "Mystery salt", View: dynamic(() => analysis().then((m) => m.Ions)) },
};

export function Simulator({ name, children }: { name: string; children: React.ReactNode }) {
  const { title, View } = SIMS[name];
  return (
    <section className="sim" aria-label={`Simulator: ${title}`}>
      <p className="worked-label sim-label"><Lucide name="flask" size={16} /> Live simulator</p>
      <p className="worked-title">{title}</p>
      <div className="sim-try"><b>Try this:</b> {children}</div>
      <View />
    </section>
  );
}

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Santal-33-inspired extrait — 10.00 g concentrate
Top: cardamom EO 0.35 g; violet leaf absolute, 10% in DPG, 0.20 g; bergamot FCF 0.15 g.
Heart: orris butter, 10% in DPG, 0.60 g; Hedione 1.20 g; cypriol EO 0.25 g.
Base: Iso E Super 2.60 g; Sandalore 1.40 g; Javanol 0.90 g; Ebanol 0.70 g; Virginia cedarwood 0.60 g; Suederal LT (leather) 0.45 g; ambroxan 0.35 g; benzyl salicylate 0.25 g.
Method: weigh base, heart, then top into amber glass (0.01 g scale); stir till ambroxan dissolves, cap, rest 48 h. Add 40.00 g perfumer's ethanol (20% concentrate); macerate dark/cool 3–4 weeks, shaking every few days. Chill overnight, paper-filter, rest 1 week. Creamy sandalwoods carry dry cedar, soft leather and powdery iris; cardamom-violet lifts it green and spiced.
Safety: flammable; keep from heat/eyes. Patch-test on inner elbow 24–48 h; stop if irritated. Avoid broken skin, children, pregnancy; check IFRA limits before wearing/sharing.`;

function writeEntry(): void {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    const file = join(preferred, "entry.txt");
    writeFileSync(file, entry, "utf8");
    chmodSync(file, 0o644);
  } catch {
    const fallback = join(process.cwd(), "output");
    mkdirSync(fallback, { recursive: true });
    const file = join(fallback, "entry.txt");
    writeFileSync(file, entry, "utf8");
    chmodSync(file, 0o644);
  }
}

writeEntry();

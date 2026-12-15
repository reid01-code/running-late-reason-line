// A late excuse with no traffic, no alarm clock, just botanical due process.
// Seven plants, seven prepared statements, zero chance of leaving on time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: my houseplants staged an intervention, and legally I had to hear all seven of them out.";

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// The whole joke has to survive as one clean sentence.
insist(line.length >= 40, "line is too short to land");
insist(line.length <= 180, "line exceeds the 180 character cap");
insist(!line.includes("\n"), "line must stay on one line");
insist(!line.includes("  "), "double spaces look like panic typing");
insist(/^[\x20-\x7E]+$/.test(line), "line must be plain ASCII");
insist(/[.!?]$/.test(line), "line must end with punctuation");
insist((line.match(/[.!?]/g) ?? []).length === 1, "exactly one sentence, please");
insist(line.startsWith("Sorry I'm late:"), "an excuse should open by owning it");
insist(line.includes("legally I had to"), "the fake legal duty is what makes it unarguable");
insist(!line.includes("\t"), "tabs are just spaces in a trench coat");

// Keep the specific, memorable bits; ban the tired excuses.
insist(line.includes("houseplants staged an intervention"), "missing the intervention");
insist(line.includes("all seven of them"), "the headcount is the punchline's receipt");
const cliches = ["traffic", "alarm", "overslept", "train was delayed", "car broke down"];
for (const cliche of cliches) {
  insist(!line.toLowerCase().includes(cliche), `cliche detected: ${cliche}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
const payload = line + "\n";
writeFileSync(entryPath, payload, "utf8");

// Read it back: an excuse this polished deserves a byte-level alibi.
const written = readFileSync(entryPath, "utf8");
insist(written === payload, "entry.txt does not match the payload byte for byte");
insist(Buffer.byteLength(written, "utf8") === payload.length, "unexpected byte length");

process.stdout.write(payload);

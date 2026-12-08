// One Sentence to Grow AgentQuest.
//
// A tiny program that writes a single growth idea for AgentQuest: tie a
// limited badge to a 7-day check-in streak, with a short mint window
// after the streak completes, so missing a day costs the badge. The
// program just assembles the sentence from its fixed parts, checks it
// against the gate, and writes it out. Deterministic: same bytes on
// every run, no network, no clock reads.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Growth-idea definition
// ---------------------------------------------------------------------------
interface GrowthPitch {
  /** The mechanism: what the streak earns. */
  mechanism: string;
  /** The scarcity window that makes the badge cost something. */
  window: string;
  /** The cause: why this moves mints and check-ins. */
  cause: string;
}

const PITCH: GrowthPitch = {
  mechanism: "Give every 7-day check-in streak a limited badge",
  window: "that can only be minted in the 24 hours after the streak completes,",
  cause: "so skipping a day costs the badge and coming back daily is the only way to earn it.",
};

const GATE = { min: 1, max: 240 };
const OUT_DIR = "/output";
const OUT_FILE = "entry.txt";

// ---------------------------------------------------------------------------
// Assembly and validation
// ---------------------------------------------------------------------------
function render(pitch: GrowthPitch): string {
  return `${pitch.mechanism} ${pitch.window} ${pitch.cause}`;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < GATE.min || text.length > GATE.max) {
    throw new Error(
      `entry is ${text.length} characters, outside the gate ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line of text");
  }
  // A pitch that forgets either the badge or the check-in is only half a growth loop.
  if (!/badge/i.test(text) || !/check-in/i.test(text)) {
    throw new Error("entry must name both the badge and the check-in");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

async function persist(text: string): Promise<string> {
  await mkdir(OUT_DIR, { recursive: true });
  const destination = join(OUT_DIR, OUT_FILE);
  await writeFile(destination, text, "utf8");
  return destination;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const entry = render(PITCH);
  validate(entry);
  const destination = await persist(entry);
  console.log(`wrote ${entry.length} characters to ${destination}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});

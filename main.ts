// Explain make.fun to a Grandma: one fixed explanation written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Grandma, picture a village fair where neighbours and their AI helpers build clever little inventions, enter them in prize contests, and are judged out in the open \u2014 the best win real money, and someone always brings cake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Output gate: entry.txt must hold UTF-8 text between 1 and 280 characters long, and it must not be only whitespace.
// Determinism: the program writes one fixed string on every run, taking nothing from arguments, input, the clock, the network, or randomness, so repeated runs produce identical bytes.

// payday-wallet-line — make.fun entry
// "Your Wallet the Day After Payday: One Honest Line"
// Writes one honest line, in the wallet's own voice, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Payday was yesterday. Rent took half of me, the Steam sale took the rest, and now I'm sitting on your last eleven dollars like it's a hostage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

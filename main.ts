import { mkdirSync, writeFileSync } from "node:fs";

// One-line cat hotel review: the bed and room service earn praise, then the
// concierge's "spa package" turns out to be the vet — the punch lands in the
// final clause, filed from the cat's hiding spot under the bed.
const REVIEW =
  "The bed was warm, room service prompt, but the spa package was just the vet \u2014 one star, filed from under the bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");

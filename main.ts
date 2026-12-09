// One Instant Noodle Pack, One Genius Upgrade
// Writes a single mouth-watering sentence — the one best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl —
// to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Crack a jammy six-minute egg over the steaming noodles so its molten golden yolk spills and coats every strand in buttery, restaurant-rich silk.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// A dry museum wall card from 3026 about a 2026 remote control (277 chars, limit 280).
const entry =
  "Remote Control, 2026. Plastic, infrared emitter, 19 buttons, two unpressed. Ritual object of the evening: pointed at a dark rectangle, shaken when unanswered, buried weekly in the sofa. Donated by a household that replaced it four times, never learning what the red button did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);

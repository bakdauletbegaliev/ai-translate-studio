import { samples, tones } from "./catalog.mjs";

const normalize = (text) => text.trim().replace(/\s+/g, " ").normalize("NFC");

export function lookupExample(text, from, to, tone) {
  const sample = samples.find((item) =>
    item.lines[from].some((line) => normalize(line) === normalize(text)),
  );
  return sample?.lines[to][tones.indexOf(tone)] ?? null;
}

export const exampleHelp =
  "Example mode supports the three sample texts below. Add OPENAI_API_KEY on the server to translate your own text.";

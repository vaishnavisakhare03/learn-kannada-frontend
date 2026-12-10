// Pure quiz logic: no React, easy to test.

export function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Kagunita repeats the base consonants (ಕ appears in both groups). Keep the first one.
export function dedupeByGlyph(chars) {
  const seen = new Set();
  return chars.filter((c) => (seen.has(c.glyph) ? false : seen.add(c.glyph)));
}

// g2r = show glyph, pick romanization.  r2g = show romanization, pick glyph.
const optionLabel = (c, type) => (type === "g2r" ? c.romanization : c.glyph);

export function buildQuestion(char, pool, mode, id) {
  const type = mode === "mixed" ? (Math.random() < 0.5 ? "g2r" : "r2g") : mode;

  // Up to 3 distractors, all with a label different from the right answer and from each other.
  const seen = new Set([optionLabel(char, type)]);
  const distractors = [];
  for (const c of shuffle(pool)) {
    const label = optionLabel(c, type);
    if (seen.has(label)) continue;
    seen.add(label);
    distractors.push(c);
    if (distractors.length === 3) break;
  }

  const options = shuffle([char, ...distractors]).map((c) => ({
    key: c.id,
    label: optionLabel(c, type),
  }));

  return { id, char, type, options, correctKey: char.id };
}

// targets = characters to ask about, pool = characters allowed as wrong answers
export function buildQuestions(targets, pool, mode, length) {
  const count = length === "all" || !length ? targets.length : Math.min(length, targets.length);
  return shuffle(targets)
    .slice(0, count)
    .map((c, i) => buildQuestion(c, pool, mode, i));
}

export type SearchEntry = {
  href: string;
  headline: string;
  topic: string;
  title: string;
  summary: string;
  words: string;
};

export function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\bmac\s?os\b/g, "mac").replace(/\bwin(?:dows)?\s?(10|11)\b/g, "windows $1").trim();
}

export function searchArticles(index: SearchEntry[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = [...new Set(phrase.split(" "))];
  const matches = [];
  for (const entry of index) {
    const title = normalize(entry.headline + " " + entry.title);
    const summary = normalize(entry.topic + " " + entry.summary);
    const headings = " " + title + " ";
    const description = " " + summary + " ";
    const text = " " + entry.words + " ";
    let score = headings.includes(" " + phrase + " ") ? 10 : 0;
    for (const term of terms) {
      // Allow incomplete words while typing, but don't match "Mac" to "machine".
      const word = " " + term + (term.length <= 3 ? " " : "");
      if (headings.includes(word)) score += 5;
      else if (description.includes(word)) score += 2;
      else if (text.includes(word)) score++;
      else { score = 0; break; }
    }
    if (score) matches.push({ entry, score });
  }
  return matches.sort((a, b) => b.score - a.score).map(match => match.entry);
}

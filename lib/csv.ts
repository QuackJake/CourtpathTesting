/** Small CSV parser: first line is the header, supports quoted fields. */
export function parseCsv<T>(text: string): T[] {
  const lines = text.trim().split(/\r?\n/);
  const split = (line: string) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)]
      .slice(0, line.endsWith(",") ? undefined : -1)
      .map((m) => m[1].replace(/^"|"$/g, "").replace(/""/g, '"'));
  const header = split(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = split(line);
    return Object.fromEntries(header.map((key, i) => [key, cells[i] ?? ""])) as T;
  });
}

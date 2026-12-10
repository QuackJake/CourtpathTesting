import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseCsv } from "./csv";
import type { Dataset } from "./types";

/**
 * The one place data enters the app. Today it reads the sample CSVs.
 * To go live, replace the body with database or API calls that return the same shapes.
 */
async function load<K extends keyof Dataset>(name: K): Promise<Dataset[K]> {
  const file = path.join(process.cwd(), "public", "data", `${name}.csv`);
  return parseCsv(await readFile(file, "utf8")) as Dataset[K];
}

export async function getDataset(): Promise<Dataset> {
  const [monthly, accounts, cube, recent, plans, california] = await Promise.all([
    load("monthly"),
    load("accounts"),
    load("cube"),
    load("recent"),
    load("plans"),
    load("california"),
  ]);
  return { monthly, accounts, cube, recent, plans, california };
}

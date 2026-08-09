import fs from "fs";
import type types = require("../../types/types");
import path from "path";

export async function readLanguageFile(path: string): Promise<void> {
  const content = await fs.promises.readFile(path, "utf8");
  const file = JSON.parse(content) as types.TranslationFileType;
  return file;
}

export async function writeFile(
  path: string,
  data: Record<string, string>,
): Promise<void> {
  await fs.promises.writeFile(path, JSON.stringify(data, null, 2), "utf8");
}

export async function getLanguageFilePaths(path: string): string[] {
  const dir = await fs.promises.readdir(path, { withFileTypes: true });
  const result = [];
  for (const file of dir) {
    if (file.isFile()) {
      result.push(file);
    }
  }
}

export function getWorkingDirectory() {
  return process.cwd();
}

export async function findLocalesDirectory(): Promise<string | undefined> {
  const cwd = await fs.promises.realpath(process.cwd());

  async function search(directory: string): Promise<string | undefined> {
    const entries = await fs.promises.readdir(directory, {
      withFileTypes: true,
    });

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const fullPath = path.join(directory, entry.name);

      if (entry.name === "locales") {
        return fullPath;
      }

      const result = await search(fullPath);

      if (result) {
        return result;
      }
    }

    return undefined;
  }

  return search(cwd);
}

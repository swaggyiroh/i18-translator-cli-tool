import fs from "fs";
import type types = require("../../types/types");

export async function readLanguageFile(path:string): Promise<void> {
  const content = await fs.promises.readFile(path, "utf8");
  const file = JSON.parse(content) as types.TranslationFileType;
  return file;
}

export async function writeFileExample(path:string,data: types.TranslationFileType): Promise<void> {
  await fs.promises.writeFile(path, JSON.stringify(data, null, 2), "utf8");
}

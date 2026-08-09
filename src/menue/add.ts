import { input } from "@inquirer/prompts";
import { getLanguageFilePaths } from "../util/files";
import { getCurrentProject } from "../util/config";


export async function addTranslation(): Promise<void> {
  const currentProject = getCurrentProject();

  const files = await getLanguageFilePaths(currentProject?.localesPath ?? "");

  console.log(files)
  const key = await input({
    message: "New Language Key:",
  });

  console.log(`  Adding new language key: ${key}`);

  
  for (const file of files) {
    const values: Record<string,string> = {}
    values[key] = await input({
      message: `Value for ${file}:`,
    });

    console.log(values)   
  }
}
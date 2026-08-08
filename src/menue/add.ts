import { input } from "@inquirer/prompts";

const files = ["de.json", "en.json"];

export async function addTranslation(): Promise<void> {
  const key = await input({
    message: "New Language Key:",
  });

  console.log(`  Adding new language key: ${key}`);

  for (const file of files) {
    const value = await input({
      message: `Value for ${file}:`,
    });

    console.log(value);
  }
}
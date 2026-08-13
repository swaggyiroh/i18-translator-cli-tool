import { input } from "@inquirer/prompts";
import { initProject } from "../../util/config";
import { findLocalesDirectory, getWorkingDirectory } from "../../util/files";

export async function init(): Promise<void> {
  const name = await input({ message: "Project Name?" });
  const path = await input({
    message: "Project Path?",
    default: getWorkingDirectory(),
  });
  const localesDir = await findLocalesDirectory();
  const localesPath = await input({
    message: "Loacles Directory Path?",
    default: localesDir ?? "",
  });
  initProject({ name, path, localesPath });
}

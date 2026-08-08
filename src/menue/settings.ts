import { select } from "@inquirer/prompts";
import Conf from "conf";

interface Configuration {
  projects: {
    projectPath: string;
    localesPath: string;
  }[];
}

async function loadConfig():Configuration {
  const config = new Conf<Configuration>({
    projectName:"i18-translation-cli-tool"
  });
 config.; 
}

async function saveConfig(config:Configuration) {}

export async function settingsMenu(): Promise<void> {
  const option = await select({
    message: "Settings",
    choices: ["Add language file", "Current language files", "Back"].map(
      (value) => ({ value }),
    ),
  });

  switch (option) {
    case "add-language":
      break;

    case "current-languages":
      break;

    case "back":
      return;
  }
}

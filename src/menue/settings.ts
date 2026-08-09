import { input, select } from "@inquirer/prompts";
import { initProject, loadConfig } from "../util/config";
import { manageProjects } from "./settings/manage";

async function init(): Promise<void> {
  const name = await input({ message: "Project Name?" });
  const path = await input({ message: "Project Path?" });
  const localesPath = await input({ message: "Loacles Directory Path?" });
  initProject({ name, path, localesPath });
}



export async function settingsMenu(): Promise<void> {
  const option = await select({
    message: "Settings",
    choices: [
      { name: "Initialize Project", value: "init" },
      { name: "Manage Projects", value: "manage" },
      { name: "Add language file", value: "add" },
      { name: "Reload language file", value: "reload" },
      { name: "Current language files", value: "current" },
      { name: "Back", value: "back" },
    ],
  });
  switch (option) {
    case "init":
      await init();
      break;
    case "add":
      break;
    case "reload":
      break;
    case "current":
      console.log(loadConfig().projects);
      break;
    case "manage":
      await manageProjects();
      break;
    case "back":
      return;
  }
}

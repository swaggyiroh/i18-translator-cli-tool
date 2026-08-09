import { select } from "@inquirer/prompts";
import { loadConfig } from "../util/config";
import { init } from "./settings/init";
import { manageProjects } from "./settings/manage";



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


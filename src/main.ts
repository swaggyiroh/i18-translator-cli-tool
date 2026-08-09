import commonjs = require("@inquirer/prompts");
import { settingsMenu } from "./menue/settings";
import { addTranslation } from "./menue/add";
import { getCurrentProject } from "./util/config";



async function main(): Promise<void> {
  const currentProject = getCurrentProject();

  while (true) {
    const option = await commonjs.select({
      message: `Current Project: ${currentProject?.name ?? "none"}`,
      choices: [
        {
          name: "Settings",
          value: "settings",
        },
        {
          name: "Add Translation",
          value: "add",
        },
        {
          name: "Search Translation",
          value: "find",
        },
        {
          name: "Exit",
          value: "exit",
        },
      ],
    });

    switch (option) {
      case "settings":
        await settingsMenu();
        break;
      case "add":
        await addTranslation();
        break;
      case "exit":
        return;
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

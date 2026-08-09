import boxen from "boxen";
import highlight from "cli-highlight";
import {
  editProject,
  loadConfig,
  ProjectConfiguration,
  saveConfig,
} from "../../util/config";
import { input, select } from "@inquirer/prompts";

export async function manageProjects(): Promise<void> {
  const config = loadConfig();

  const project = await select({
    message: "Projects",
    choices: config.projects.map((project) => ({
      name: project.name,
      value: project,
      description: highlight(JSON.stringify(project, null, 2), {
        language: "json",
      }),
    })),
  });

  const selected = config.projects.filter((p) => p.name === project.name)[0];

  console.log(
    "\n" +
      highlight(JSON.stringify(selected, null, 2), {
        language: "json",
      }) +
      "\n",
  );

  const option = await select({
    message: "Settings",
    choices: [
      { name: "Back", value: "back" },
      { name: "Edit", value: "edit" },
    ],
  });

  switch (option) {
    case "back":
      return;
    case "edit":
      await edit(selected);
      break;
  }
}

async function edit(project: ProjectConfiguration) {
  const option = await select({
    message: "edit",
    choices: [
      { name: `name : ${project.name}`, value: "name" },
      { name: `path : ${project.path}`, value: "path" },
      { name: `localesPath : ${project.localesPath}`, value: "localesPath" },
    ],
  });

  const changePath = async () => {
    const newPath = await input({ message: "new path" });
    project.path = newPath;
  };
  const changeLocalesPath = async () => {
    const newLoacalesPath = await input({ message: "new newLoacalesPath" });
    project.localesPath = newLoacalesPath;
  };

  switch (option) {
    case "name":
      const newName = await input({ message: "new name" });
      project.name = newName;
      editProject(project);
      break;
    case "path":
      await changePath;
      break;
    case "localesPath":
      await changeLocalesPath;
      break;
  }
}

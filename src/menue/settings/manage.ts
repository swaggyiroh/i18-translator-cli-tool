import highlight from "cli-highlight";
import {
  editProject,
  loadConfig,
  ProjectConfiguration,
  removeProject,
} from "../../util/config";
import { input, select } from "@inquirer/prompts";

export async function manageProjects(): Promise<void> {
  const config = loadConfig();

const choices = config.projects.map((project) => ({
  name: project.name,
  value: project.name,
  description: highlight(JSON.stringify(project, null, 2), {
    language: "json",
  }),
}));

choices.push({
  name: "Back", value: "back",
  description: ""
});

const project = await select({
  message: "Projects",
  choices,
});

if (project === "back") {
  return;
}
  const selected = config.projects.filter((p) => p.name === project)[0];

  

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
      { name: "Edit", value: "edit" },
      { name: "DELETE", value: "del" },
      { name: "Back", value: "back" },
    ],
  });

  switch (option) {
    case "back":
      return;
    case "edit":
      await edit(config.projects.find(a => a.name = project)!);
      break;
    case "del":
      await del(config.projects.find(a => a.name = project)!);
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

  const projectName = project.name;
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
      editProject(projectName,project);
      break;
    case "path":
      await changePath;
      break;
    case "localesPath":
      await changeLocalesPath;
      break;
  }
}

async function del(project: ProjectConfiguration) {
  if(await input({message:"are you sure? y/N"}) !== "y"){
    console.log("abord")
    return;
  }

  await removeProject(project)
  console.log(`removed project: ${project.name}`)
        
}

import Conf from "conf";
import { getWorkingDirectory } from "./files";

export type ProjectConfiguration = {
  name:string;
    path:string;
    localesPath:string;
}

export type Configuration = {
  projects: ProjectConfiguration[];
};

const configStore = new Conf<Configuration>({
  projectName: "i18-translation-cli-tool",
  defaults: {
    projects: [],
  },
});

export function loadConfig(): Configuration {
  return configStore.store;
}

export function saveConfig(newConfig: Configuration): boolean {
  try {
    configStore.store = newConfig;
    return true;
  } catch {
    return false;
  }
}

export function getProjectByPath(path:string){
  const config = loadConfig();
  return config.projects.find((project) => project.path === path);
}

export function getCurrentProject(){
  const current = getWorkingDirectory();
  return getProjectByPath(current);
}


export async function editProject(projectName:string,project: ProjectConfiguration): Promise<void> {
  const config =  loadConfig();

  const existing = config.projects.find(
    (p) => p.name === projectName
  );

  if (!existing) {
    throw new Error(`Project "${project.name}" not found`);
  }

  existing.localesPath = project.localesPath;
  existing.name = project.name;
  existing.path = project.path;

   saveConfig(config);
}

export async function initProject(project: ProjectConfiguration): Promise<void>{
  const config =  loadConfig();

  if(config.projects.find((p) => {
    return (p.name === project.name || p.path === project.path || p.localesPath === project.localesPath)
  })){
    console.log("project exists already")
    return;
  }
  config.projects.push(project);

  saveConfig(config);

}

export async function removeProject(project: ProjectConfiguration): Promise<void> {
  const config = loadConfig();
  config.projects = config.projects.filter((p) => p.name !== project.name)
  saveConfig(config);
}
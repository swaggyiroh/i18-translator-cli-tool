import Conf from "conf";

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

export async function editProject(project: ProjectConfiguration): Promise<void> {
  const config = await loadConfig();

  const existing = config.projects.find(
    (p) => p.name === project.name
  );

  if (!existing) {
    throw new Error(`Project "${project.name}" not found`);
  }

  existing.localesPath = project.localesPath;
  existing.name = project.name;
  existing.path = project.path;

  await saveConfig(config);
}
export async function initProject(project: ProjectConfiguration): void {
  const config = await loadConfig();

  if(config.projects.find((p) => {
    return (p.name === project.name || p.path === project.path || p.localesPath === project.localesPath)
  })){
    console.log("HALLO")
    return;
  }
  config.projects.push(project);

  saveConfig(config);

}
import { withBasePath } from "@/lib/base-path";

// order = keycap layout, 6 per row
export enum SkillNames {
  CSHARP = "csharp",
  TS = "ts",
  JS = "js",
  PYTHON = "python",
  ANGULAR = "angular",
  RXJS = "rxjs",
  ANGULAR_MATERIAL = "angularmaterial",
  HTML = "html",
  CSS = "css",
  BOOTSTRAP = "bootstrap",
  ASPNET = "aspnetcore",
  DOTNET = "dotnet",
  WEBAPI = "webapi",
  EF = "efcore",
  MICROSERVICES = "microservices",
  REST = "rest",
  AZURE = "azure",
  AZURE_FUNCTIONS = "azurefunctions",
  AZURE_SQL = "azuresql",
  SQLSERVER = "sqlserver",
  MYSQL = "mysql",
  FASTAPI = "fastapi",
  POWERBI = "powerbi",
  GIT = "git",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.CSHARP]: {
    id: 1,
    name: "csharp",
    label: "C#",
    shortDescription: "Strongly typed backend development with .NET.",
    color: "#68217a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    keyboardColor: "#8a2be2",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Typed JavaScript for scalable web applications.",
    color: "#3178c6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: withBasePath("/assets/keyboard/logos/ts.svg"),
    keyboardColor: "#008fd5",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "The language of the modern web.",
    color: "#f7df1e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: withBasePath("/assets/keyboard/logos/js.svg"),
    keyboardColor: "#ff9408",
  },
  [SkillNames.PYTHON]: {
    id: 4,
    name: "python",
    label: "Python",
    shortDescription: "APIs, automation and AI-powered solutions.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardColor: "#ffd43b",
  },
  [SkillNames.ANGULAR]: {
    id: 5,
    name: "angular",
    label: "Angular",
    shortDescription: "Component-driven enterprise frontend development.",
    color: "#dd0031",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg",
    keyboardColor: "#dd0031",
  },
  [SkillNames.RXJS]: {
    id: 6,
    name: "rxjs",
    label: "RxJS",
    shortDescription: "Reactive programming for Angular applications.",
    color: "#b7178c",
    icon: "https://cdn.simpleicons.org/reactivex/B7178C",
    keyboardColor: "#b7178c",
  },
  [SkillNames.ANGULAR_MATERIAL]: {
    id: 7,
    name: "angularmaterial",
    label: "Angular Material",
    shortDescription: "Accessible, consistent Angular UI components.",
    color: "#dd0031",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg",
    keyboardColor: "#c3002f",
  },
  [SkillNames.HTML]: {
    id: 8,
    name: "html",
    label: "HTML5",
    shortDescription: "Semantic, accessible page structure.",
    color: "#e34f26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardColor: "#e34f26",
  },
  [SkillNames.CSS]: {
    id: 9,
    name: "css",
    label: "CSS3",
    shortDescription: "Responsive layouts and polished interfaces.",
    color: "#1572b6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    keyboardColor: "#1572b6",
  },
  [SkillNames.BOOTSTRAP]: {
    id: 10,
    name: "bootstrap",
    label: "Bootstrap",
    shortDescription: "Responsive layouts with a proven UI toolkit.",
    color: "#7952b3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    keyboardColor: "#7952b3",
  },
  [SkillNames.ASPNET]: {
    id: 11,
    name: "aspnetcore",
    label: "ASP.NET Core",
    shortDescription: "Secure, scalable web APIs and services.",
    color: "#512bd4",
    icon: "https://cdn.simpleicons.org/dotnet/512BD4",
    keyboardColor: "#512bd4",
  },
  [SkillNames.DOTNET]: {
    id: 12,
    name: "dotnet",
    label: ".NET 8",
    shortDescription: "Enterprise application development on .NET 8.",
    color: "#512bd4",
    icon: "https://cdn.simpleicons.org/dotnet/512BD4",
    keyboardColor: "#6c3fd1",
  },
  [SkillNames.WEBAPI]: {
    id: 13,
    name: "webapi",
    label: "Web API",
    shortDescription: "RESTful services for web and mobile clients.",
    color: "#512bd4",
    icon: "https://cdn.simpleicons.org/swagger/85EA2D",
    keyboardColor: "#85ea2d",
  },
  [SkillNames.EF]: {
    id: 14,
    name: "efcore",
    label: "Entity Framework Core",
    shortDescription: "Typed data access and database migrations.",
    color: "#512bd4",
    icon: "https://cdn.simpleicons.org/dotnet/512BD4",
    keyboardColor: "#512bd4",
  },
  [SkillNames.MICROSERVICES]: {
    id: 15,
    name: "microservices",
    label: "Microservices",
    shortDescription: "Modular services designed to scale independently.",
    color: "#326ce5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg",
    keyboardColor: "#326ce5",
  },
  [SkillNames.REST]: {
    id: 16,
    name: "rest",
    label: "REST APIs",
    shortDescription: "Clean, well-documented API integrations.",
    color: "#ff6c37",
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
    keyboardColor: "#ff6c37",
  },
  [SkillNames.AZURE]: {
    id: 17,
    name: "azure",
    label: "Microsoft Azure",
    shortDescription: "Cloud services, integrations and deployments.",
    color: "#0078d4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    keyboardColor: "#0078d4",
  },
  [SkillNames.AZURE_FUNCTIONS]: {
    id: 18,
    name: "azurefunctions",
    label: "Azure Functions",
    shortDescription: "Event-driven serverless compute on Azure.",
    color: "#0062ad",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    keyboardColor: "#0062ad",
  },
  [SkillNames.AZURE_SQL]: {
    id: 19,
    name: "azuresql",
    label: "Azure SQL",
    shortDescription: "Managed relational data in the cloud.",
    color: "#0078d4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg",
    keyboardColor: "#0078d4",
  },
  [SkillNames.SQLSERVER]: {
    id: 20,
    name: "sqlserver",
    label: "SQL Server",
    shortDescription: "Relational data modeling and query tuning.",
    color: "#cc2927",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
    keyboardColor: "#cc2927",
  },
  [SkillNames.MYSQL]: {
    id: 21,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Relational databases for web applications.",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    keyboardColor: "#4479a1",
  },
  [SkillNames.FASTAPI]: {
    id: 22,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "High-performance Python APIs.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardColor: "#009688",
  },
  [SkillNames.POWERBI]: {
    id: 23,
    name: "powerbi",
    label: "Power BI",
    shortDescription: "Business intelligence dashboards and reporting.",
    color: "#f2c811",
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23F2C811'/%3E%3Ctext x='12' y='16' font-family='Arial' font-size='9' font-weight='bold' text-anchor='middle' fill='%23000'%3EBI%3C/text%3E%3C/svg%3E",
    keyboardColor: "#f2c811",
  },
  [SkillNames.GIT]: {
    id: 24,
    name: "git",
    label: "Git",
    shortDescription: "Version control and collaborative development.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: withBasePath("/assets/keyboard/logos/git.svg"),
    keyboardColor: "#ff4622",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Dec 2024", end: "Present" }],
    title: "Software Engineer (.NET Full Stack Developer)",
    company: "TechStar Group · Chennai, India",
    description: [
      "Building Carrington, a patient appointment booking system for a US healthcare provider.",
      "Developing Angular components and .NET 8 APIs for appointment scheduling workflows.",
      "Implementing authentication, Entity Framework Core data access and Azure integrations.",
      "Designing REST APIs and microservices backed by SQL Server for enterprise applications.",
      "Supporting internal enterprise apps plus Business Intelligence and Power Platform solutions.",
    ],
    skills: [
      SkillNames.ANGULAR,
      SkillNames.TS,
      SkillNames.CSHARP,
      SkillNames.ASPNET,
      SkillNames.DOTNET,
      SkillNames.SQLSERVER,
      SkillNames.AZURE,
    ],
  },
  {
    id: 2,
    periods: [{ start: "May 2024", end: "Nov 2024" }],
    title: "GenAI Trainee",
    company: "PALGenie Technologies · Chennai, India",
    description: [
      "Built a dashboard authentication API using Python and FastAPI.",
      "Developed a document extraction API with Azure Form Recognizer.",
      "Integrated REST endpoints and validated extracted document data.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.AZURE,
      SkillNames.REST,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};

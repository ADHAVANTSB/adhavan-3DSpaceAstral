import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const textSkill = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-xs font-bold">{mark}</span>,
});
const PROJECT_SKILLS = {
  ts: brand("TypeScript", "typescript-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  angular: textSkill("Angular", "Ng"),
  rxjs: textSkill("RxJS", "Rx"),
  html: textSkill("HTML5", "HTML"),
  css: textSkill("CSS3", "CSS"),
  csharp: textSkill("C#", "C#"),
  aspnet: textSkill("ASP.NET Core", "ASP"),
  dotnet: textSkill(".NET 8", ".NET"),
  ef: textSkill("EF Core", "EF"),
  sqlserver: textSkill("SQL Server", "SQL"),
  azure: textSkill("Azure", "Az"),
  rest: textSkill("REST APIs", "API"),
  fastapi: textSkill("FastAPI", "Fast"),
  formRecognizer: textSkill("Azure Form Recognizer", "FR"),
  nltk: textSkill("NLTK", "NLTK"),
  adf: textSkill("Azure Data Factory", "ADF"),
  fabric: textSkill("Microsoft Fabric", "Fabric"),
  powerbi: textSkill("Power BI", "PBI"),
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "storekit",
    category: "Healthcare appointment booking",
    title: "Dial Care",
    src: "/assets/projects-screenshots/storekit/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.angular,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.rxjs,
      ],
      backend: [
        PROJECT_SKILLS.csharp,
        PROJECT_SKILLS.aspnet,
        PROJECT_SKILLS.dotnet,
        PROJECT_SKILLS.ef,
        PROJECT_SKILLS.sqlserver,
        PROJECT_SKILLS.rest,
        PROJECT_SKILLS.azure,
      ],
    },
    live: "#",
    // Enterprise project — no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A patient appointment booking system for Carrington.
          </TypographyP>
          <TypographyP className="font-mono ">
            An enterprise healthcare scheduling application built with Angular
            on the frontend and .NET APIs on the backend, backed by SQL Server
            and Microsoft Azure.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Appointment booking experience
          </TypographyH3>
          <p className="font-mono mb-2">
            Angular components and TypeScript power the scheduling interface,
            with RxJS handling reactive UI flows and HTML5/CSS3 providing the
            responsive layout.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/storekit/orders.png`,
              `${BASE_PATH}/storekit/login.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            APIs, data and authentication
          </TypographyH3>
          <p className="font-mono mb-2">
            ASP.NET Core and .NET 8 services expose REST APIs, with Entity
            Framework Core for data access, SQL Server for persistence,
            authentication for protected workflows, and Azure integrations for
            cloud services.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/storekit/storefront.png`,
              `${BASE_PATH}/storekit/themes.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "unottr",
    category: "Tamil & English voice assistant",
    title: "Aval AI Assistant",
    src: "/assets/projects-screenshots/unottr/landing.webp",
    screenshots: ["landing.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [],
    },
    live: "#",
    github: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A voice assistant that speaks Tamil and English.
          </TypographyP>
          <TypographyP className="font-mono ">
            Aval is a bilingual voice assistant built around listening and
            speaking naturally in two languages, with a responsive React
            interface for the conversation.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Bilingual voice experience
          </TypographyH3>
          <p className="font-mono mb-2">
            The interface supports Tamil and English conversations, using
            TypeScript and React with Vite for the frontend build. Tailwind CSS
            and shadcn/ui provide the layout and controls.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/unottr/transcript.png`,
              `${BASE_PATH}/unottr/library.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "codingducks",
    category: "Document automation API",
    title: "Document Extraction API",
    src: "/assets/projects-screenshots/codingducks/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.formRecognizer,
        PROJECT_SKILLS.rest,
      ],
    },
    live: "#",
    // Internal API — no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An API for extracting structured data from documents.
          </TypographyP>
          <TypographyP className="font-mono ">
            A Python service that uses Azure Form Recognizer to turn document
            content into structured data for downstream applications.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Document extraction
          </TypographyH3>
          <p className="font-mono mb-2">
            Azure Form Recognizer processes documents and returns structured
            fields through the extraction workflow.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codingducks/problems.png`,
              `${BASE_PATH}/codingducks/problem.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">FastAPI service</TypographyH3>
          <p className="font-mono mb-2">
            A FastAPI backend exposes REST endpoints for document extraction
            requests, keeping the service focused and straightforward to
            integrate.
          </p>
        </div>
      );
    },
  },
  {
    id: "gumbalup",
    category: "Interactive digital platform",
    title: "Nakshatra",
    src: "/assets/projects-screenshots/gumbalup/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.angular,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
      ],
      backend: [],
    },
    live: "#",
    github: "https://github.com/ADHAVANTSB/nakshatra-app",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An interactive digital platform built with Angular.
          </TypographyP>
          <TypographyP className="font-mono ">
            Nakshatra is an Angular application focused on a responsive,
            interactive digital experience.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Angular frontend
          </TypographyH3>
          <p className="font-mono mb-2">
            The platform uses Angular and TypeScript for its component
            architecture, with HTML5 and CSS3 shaping the responsive interface.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/gumbalup/dashboard.png`,
              `${BASE_PATH}/gumbalup/editor.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "peakposts",
    category: "E-commerce & AI chatbot",
    title: "AI Chocolate Shop",
    src: "/assets/projects-screenshots/peakposts/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.nltk,
      ],
    },
    live: "#",
    github: "https://github.com/ADHAVANTSB/AI_chocolate_shop_chat_bot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI chatbot for an online chocolate shop.
          </TypographyP>
          <TypographyP className="font-mono ">
            A Python chatbot that helps customers with product information and
            shopping questions through natural conversation.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Intent-based conversations
          </TypographyH3>
          <p className="font-mono mb-2">
            The bot is trained on intents to recognise customer questions and
            return relevant responses, with the data and training flow kept
            separate from the main application.
          </p>
          <SlideShow images={[`${BASE_PATH}/peakposts/posts.png`]} />

          <TypographyH3 className="my-4 mt-8">Python tooling</TypographyH3>
          <p className="font-mono mb-2">
            Built with Python, NLTK and NumPy, the project uses a training
            script and intent definitions to prepare the chatbot model.
          </p>
        </div>
      );
    },
  },
  {
    id: "kanbi",
    category: "Data engineering",
    title: "ADF to Fabric Migration",
    src: "/assets/projects-screenshots/kanbi/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.adf,
        PROJECT_SKILLS.fabric,
        PROJECT_SKILLS.azure,
        PROJECT_SKILLS.sqlserver,
      ],
    },
    live: "#",
    // Internal migration — no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Migrating data integration workflows to Microsoft Fabric.
          </TypographyP>
          <TypographyP className="font-mono ">
            A data engineering project that moves existing Azure Data Factory
            pipelines to Microsoft Fabric as the unified analytics platform.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Pipeline migration
          </TypographyH3>
          <p className="font-mono mb-2">
            Existing ADF workflows are recreated in Microsoft Fabric, with
            Azure-based data services and SQL Server sources supporting the
            migration.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/kanbi/board.png`,
              `${BASE_PATH}/kanbi/dashboard.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Business intelligence",
    title: "Power BI Dashboard",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    screenshots: ["1.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.powerbi,
        PROJECT_SKILLS.sqlserver,
        PROJECT_SKILLS.azure,
      ],
    },
    live: "#",
    // Internal report — no public source link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A business intelligence dashboard built with Power BI.
          </TypographyP>
          <TypographyP className="font-mono ">
            An interactive reporting dashboard that presents business data in a
            clear, visual format for decision-making.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Reporting &amp; visualisation
          </TypographyH3>
          <p className="font-mono mb-2">
            Power BI visuals bring the underlying SQL Server and Azure data into
            an interactive report designed for business users.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/projects.png`,
              `${BASE_PATH}/portfolio/project.png`,
            ]}
          />
        </div>
      );
    },
  },
];
export default projects;

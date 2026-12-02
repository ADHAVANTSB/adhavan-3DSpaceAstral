const config = {
  title: "Adhavan T S B | Software Engineer",
  description: {
    long: "Adhavan T S B, a software engineer and .NET full stack developer building enterprise-grade applications with Angular, C#, ASP.NET Core, .NET 8, SQL Server and Microsoft Azure.",
    short:
      "Portfolio of Adhavan T S B, a software engineer building scalable web applications, REST APIs, cloud integrations and AI-powered solutions.",
  },
  keywords: [
    "Adhavan T S B",
    "portfolio",
    "software engineer",
    ".NET full stack developer",
    "Angular",
    "TypeScript",
    "C#",
    "ASP.NET Core",
    ".NET 8",
    "SQL Server",
    "Microsoft Azure",
    "REST APIs",
    "Microservices",
    "FastAPI",
    "Power BI",
  ],
  author: "Adhavan T S B",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Software Engineer | .NET Full Stack Developer",
  email: "adhavan955@gmail.com",
  site: "https://adhavantsb.github.io/adhavan-3DSpaceAstral",

  // for github stars button
  githubUsername: "ADHAVANTSB",
  githubRepo: "adhavan-3DSpaceAstral",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://github.com/ADHAVANTSB",
  social: {
    linkedin: "https://www.linkedin.com/in/adhavan-tsb",
    github: "https://github.com/ADHAVANTSB",
  },
};
export { config };

import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "NA Coffee & Roastery",
    description:
      "A company profile website for NA Coffee & Roastery.",
    image: "/projects/project1.png",
    tags: ["React.js", "Typescript", "Tailwind CSS", "Vercel"],
    link: "https://na-coffee-roastery.vercel.app/",
    github: "https://github.com/niccaustin/Company-Website-Code-Challenge-2-",
  },
  {
    title: "EventHype",
    description:
      "A dual-sided event ticketing platform with specialized dashboards that enable organizers to manage event lifecycles and attendees to seamlessly discover, register, and track transactions.",
    image: "/projects/project2.png",
    tags: ["React.js", "Express.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Vercel"],
    link: "https://eventhype.vercel.app/",
    githubFrontend: "https://github.com/wisnu-10/frontend-miniproject",
    githubBackend: "https://github.com/wisnu-10/backend-miniproject",
  },
  {
    title: "MagerBeliGrocery",
    description:
      "A location-aware online grocery platform that always displays products from the nearest store branch to the user.",
    image: "/projects/project3.png",
    tags: ["Next.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma", "Midtrans", "Vercel"],
    link: "https://mbg-plum.vercel.app/",
    githubFrontend: "https://github.com/Boreneoux/mbg-fe",
    githubBackend: "https://github.com/Boreneoux/MBG-BE",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in w-full md:w-[calc(50%-1rem)] lg:max-w-[560px]"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.link && project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                      title="Live Demo"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                      title="Source Code"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.githubFrontend && project.githubFrontend !== "#" && (
                    <a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-full glass text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1.5"
                      title="Frontend Repository"
                    >
                      <Github className="w-4 h-4" /> FE
                    </a>
                  )}
                  {project.githubBackend && project.githubBackend !== "#" && (
                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-full glass text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1.5"
                      title="Backend Repository"
                    >
                      <Github className="w-4 h-4" /> BE
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/niccaustin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};
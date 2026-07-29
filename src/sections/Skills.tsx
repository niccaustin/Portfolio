import { 
  Code2, 
  Atom, 
  Globe, 
  Palette, 
  Server, 
  Terminal, 
  Network, 
  Database, 
  Zap, 
  GitBranch, 
  Github, 
  Triangle, 
  Send,
  Braces,
  Layers
} from "lucide-react";

const skills = [
  { name: "JavaScript", icon: Braces },
  { name: "TypeScript", icon: Code2 },
  { name: "React.js", icon: Atom },
  { name: "Next.js", icon: Globe },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Terminal },
  { name: "RESTful APIs", icon: Network },
  { name: "PostgreSQL", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "Redis", icon: Zap },
  { name: "Prisma", icon: Layers },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
  { name: "Vercel", icon: Triangle },
  { name: "Postman", icon: Send },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background/50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">My Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight text-white animate-fade-in animation-delay-100">
            Technologies & Tools
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in animation-delay-200">
            A curated list of tools and technologies I use to build robust and scalable applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 animate-fade-in animation-delay-300">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col items-center justify-center p-6 rounded-2xl glass hover:bg-primary/5 hover:text-primary transition-all duration-300 hover:scale-105 hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(32,178,166,0.15)] cursor-default text-center gap-4 border border-white/5 hover:border-primary/30"
              >
                <div className="p-4 rounded-xl bg-white/5 group-hover:bg-primary/10 text-muted-foreground group-hover:text-primary transition-all duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <span className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors duration-300">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

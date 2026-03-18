import { motion } from "framer-motion";
import { ExternalLink, Database, Globe, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  year: string;
  description: string;
  tags: string[];
  bullets: string[];
  icon: React.ElementType;
  link?: string;
}

const projects: Project[] = [
  {
    title: "In-Memory Key-Value Database",
    year: "2025",
    description: "Custom in-memory key-value database simulating core components of modern data storage systems.",
    tags: ["Rust"],
    icon: Database,
    bullets: [
      "O(1) average-time complexity using optimized hash-based data structures",
      "Rust ownership model for zero memory leaks and no race conditions",
      "Command execution pipeline: parsing → execution → response generation",
    ],
  },
  {
    title: "NeoVision – 3D Space Visualization",
    year: "2025",
    description: "Full-stack web app for real-time 3D visualization of Near-Earth Objects.",
    tags: ["React.js", "Node.js", "Three.js", "Sass"],
    icon: Globe,
    bullets: [
      "Performant 3D rendering pipelines with frame stability optimization",
      "Modular React component architecture for scalability",
      "Backend API integration for dynamic, data-driven rendering",
    ],
    link: "#",
  },
  {
    title: "ANN Optimizer Evaluation for IDS",
    year: "2025",
    description: "Multi-layer ANN model to detect and classify malicious network activity with optimizer comparison.",
    tags: ["Python", "TensorFlow", "Deep Learning"],
    icon: Brain,
    bullets: [
      "Compared Adam, SGD, and RMSprop optimizer training performance",
      "Evaluated accuracy, precision, and recall across architectures",
      "Analyzed optimizer impact on convergence speed and detection accuracy",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Matching grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_40%,transparent_110%)] opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">Selected Work</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter text-foreground">
            Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-card rounded-xl border border-border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <project.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {project.year}
                </span>
              </div>

              <h3 className="font-semibold text-foreground mb-2 leading-snug">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

              <ul className="text-xs text-muted-foreground space-y-1.5 mb-5 list-none">
                {project.bullets.map((b, i) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="text-primary mt-0.5 shrink-0">›</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 items-center pt-4 border-t border-border">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-muted text-[10px] font-medium rounded-md text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
                {project.link && (
                  <a
                    href={project.link}
                    className="ml-auto p-1.5 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

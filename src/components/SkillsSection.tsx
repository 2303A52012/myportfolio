import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiJavascript,
  SiKeras,
  SiMysql,
  SiPostman,
  SiPython,
  SiRust,
  SiScikitlearn,
  SiTensorflow,
  SiThreedotjs,
} from "react-icons/si";

type Skill = {
  name: string;
  icon: IconType;
};

type SkillCategory = {
  label: string;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "Rust", icon: SiRust },
      { name: "SQL", icon: SiMysql },
    ],
  },
  {
    label: "Frontend & Web",
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Three.js", icon: SiThreedotjs },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    label: "Backend & Systems",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "REST APIs", icon: SiPostman },
    ],
  },
  {
    label: "AI / ML",
    skills: [
      { name: "Machine Learning", icon: SiScikitlearn },
      { name: "Deep Learning", icon: SiTensorflow },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Keras", icon: SiKeras },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_100%,#000_40%,transparent_110%)] opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">Toolkit</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter text-foreground">
            Technical Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="bg-card rounded-xl border border-border p-5"
            >
              <h3 className="font-mono-label text-muted-foreground mb-4">{cat.label}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center text-center px-3 py-3 bg-muted/70 rounded-lg border border-transparent hover:border-primary/20 transition-colors duration-200"
                  >
                    <skill.icon className="h-5 w-5 text-primary mb-2" />
                    <span className="text-sm font-medium text-foreground leading-tight">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Award } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const HeroSection = () => {
  const emailLink =
    "mailto:palakurthilalithprakash@gmail.com?subject=Opportunity%20Discussion&body=Hi%20Lalith%2C%20I%20would%20like%20to%20connect%20with%20you.";

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <motion.span
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="font-mono-label text-primary mb-4 block"
      >
        Available for opportunities
      </motion.span>
      <motion.h1
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-5xl md:text-7xl font-semibold tracking-tighter text-foreground mb-8 leading-[1.05]"
      >
        Building intelligent systems with{" "}
        <span className="text-slate-400">functional precision.</span>
      </motion.h1>
      <motion.p
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-xl text-slate-500 max-w-2xl leading-relaxed mb-10"
      >
        CS & AI/ML student at SR University, specializing in systems programming,
        full-stack development, and machine learning. Currently maintaining a 9.5 CGPA
        and obsessing over the details that matter.
      </motion.p>
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-wrap gap-4"
      >
        <a
          href={emailLink}
          className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-90"
        >
          <Mail className="w-4 h-4" />
          Get in touch
        </a>
        <a
          href="https://github.com/lalith2485"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted"
        >
          <Github className="w-4 h-4" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/palakurthi-lalith-prakash/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted"
        >
          <Linkedin className="w-4 h-4" />
          LinkedIn
        </a>
        <a
          href="https://www.credly.com/users/palakurthi-lalith-prakash/badges#credly"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted"
        >
          <Award className="w-4 h-4" />
          Credly
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;

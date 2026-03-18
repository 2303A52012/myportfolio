import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { motion } from "framer-motion";
import { ArrowDown, Check, Copy, Download, FileText, Github, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function HeroBlock() {
  const emailAddress = "palakurthilalithprakash@gmail.com";
  const [isDark, setIsDark] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const resumeUrl = "/resume.pdf";

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = storedTheme ? storedTheme === "dark" : prefersDark;

    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  const handleThemeToggle = () => {
    const nextThemeIsDark = !isDark;
    setIsDark(nextThemeIsDark);
    document.documentElement.classList.toggle("dark", nextThemeIsDark);
    localStorage.setItem("theme", nextThemeIsDark ? "dark" : "light");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="absolute right-6 top-6 z-20">
        <Button
          variant="outline"
          size="icon"
          onClick={handleThemeToggle}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="bg-background/80 backdrop-blur-sm"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-foreground mb-4">
              Lalith Prakash
              <span className="block text-primary">Palakurthi</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-mono-label text-primary mb-6"
          >
            Full Stack Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crafting beautiful, performant web applications with modern
            technologies. Passionate about clean code and exceptional user
            experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg">
                  <FileText className="mr-2 h-4 w-4" />
                  View Resume
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl w-[95vw]">
                <DialogHeader className="text-center">
                  <DialogTitle className="text-2xl">Download Resume</DialogTitle>
                  <DialogDescription className="pt-2">
                    Get my latest resume to learn more about my experience, skills, and achievements.
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                  <Button asChild size="lg" className="flex-1 sm:flex-initial">
                    <a href={resumeUrl} download>
                      <Download className="mr-2 h-5 w-5" />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="lg" asChild>
              <a href="#projects">
                View Projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex justify-center gap-4"
          >
            {[
              { icon: Github, href: "https://github.com/lalith2485" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/palakurthi-lalith-prakash/" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-200"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="p-3 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-200"
                  aria-label="Show email contact"
                >
                  <Mail className="h-5 w-5" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-72" align="center">
                <p className="text-sm font-medium text-foreground">Email</p>
                <p className="text-sm text-muted-foreground mt-1 break-all">{emailAddress}</p>
                <Button onClick={handleCopyEmail} size="sm" className="mt-3 w-full">
                  {copiedEmail ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                  {copiedEmail ? "Copied" : "Copy email"}
                </Button>
              </PopoverContent>
            </Popover>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}

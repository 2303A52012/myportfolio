import { motion } from "framer-motion";
import { Briefcase, Award, ExternalLink, ShieldCheck } from "lucide-react";

interface Experience {
  role: string;
  org: string;
  year: string;
  description: string;
  linkedinUrl: string;
}

interface Certification {
  title: string;
  issuer: string;
  year: string;
  verifyUrl: string;
  badgeImage: string;
}

interface Achievement {
  title: string;
  year: string;
  description: string;
  linkedinUrl: string;
}

const experiences: Experience[] = [
  {
    role: "Event Manager",
    org: "AWS Cloud Student Chapter",
    year: "2026",
    description: "Organized and executed cloud-focused technical events, improving student participation and engagement.",
    linkedinUrl: "https://www.linkedin.com/in/palakurthi-lalith-prakash/",
  },
  {
    role: "Treasurer",
    org: "Cloud Computing & DevOps Club",
    year: "2025",
    description: "Managed financial planning and supported execution of technical initiatives.",
    linkedinUrl: "https://www.linkedin.com/in/palakurthi-lalith-prakash/",
  },
];

const certifications: Certification[] = [
  {
    title: "AWS Cloud Foundations",
    issuer: "AWS",
    year: "2025",
    verifyUrl: "https://www.credly.com/users/palakurthi-lalith-prakash/badges#credly",
    badgeImage: "/badges/aws.png",
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    year: "2025",
    verifyUrl: "https://www.credly.com/users/palakurthi-lalith-prakash/badges#credly",
    badgeImage: "/badges/nvidia.png",
  },
  {
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    year: "2025",
    verifyUrl: "https://www.credly.com/users/palakurthi-lalith-prakash/badges#credly",
    badgeImage: "/badges/azure.png",
  },
];

const achievements: Achievement[] = [
  {
    title: "Academic Excellence Award",
    year: "2024-2025",
    description: "Top student in department.",
    linkedinUrl: "https://www.linkedin.com/in/palakurthi-lalith-prakash/",
  },
  {
    title: "Academic Excellence Award",
    year: "2025-2026",
    description: "Consistent top academic performance.",
    linkedinUrl: "https://www.linkedin.com/in/palakurthi-lalith-prakash/",
  },
];

const ExperienceSection = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono-label text-primary mb-4 block">Background</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter text-foreground">
            Experience & Credentials
          </h2>
        </motion.div>

        <div className="space-y-8">
          {/* Leadership Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">Leadership</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experiences.map((exp) => (
                <a
                  key={`${exp.org}-${exp.role}`}
                  href={exp.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-border bg-background/60 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h4 className="font-medium text-sm text-foreground">{exp.role}</h4>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider shrink-0">{exp.year}</span>
                  </div>
                  <p className="text-xs text-primary font-medium mb-1">{exp.org}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-primary font-medium">
                    View on LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">Certifications</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-border bg-background/60 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="h-12 w-12 rounded-md border border-border bg-card/70 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={cert.badgeImage}
                          alt={`${cert.title} badge`}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0">
                      <h4 className="text-sm font-medium text-foreground">{cert.title}</h4>
                      <p className="text-xs text-primary mt-1">{cert.issuer}</p>
                    </div>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider shrink-0">{cert.year}</span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-primary font-medium">
                    Verify certificate <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground">Achievements</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach) => (
                <a
                  key={`${ach.title}-${ach.year}`}
                  href={ach.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-border bg-background/60 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-medium text-foreground">{ach.title}</h4>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider shrink-0">{ach.year}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-2">{ach.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-primary font-medium">
                    Open supporting post <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

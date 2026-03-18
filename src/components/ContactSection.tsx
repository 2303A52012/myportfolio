import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const emailLink =
    "mailto:palakurthilalithprakash@gmail.com?subject=Opportunity%20Discussion&body=Hi%20Lalith%2C%20I%20would%20like%20to%20connect%20with%20you.";

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="font-mono-label text-primary mb-4 block">Contact</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter text-foreground mb-4">
            Let's work together
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
            Currently open to internships, freelance projects, and collaboration opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button asChild size="lg">
              <a href={emailLink}>
                <Mail className="mr-2 h-4 w-4" />
                Send an Email
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+917330055892">
                <Phone className="mr-2 h-4 w-4" />
                +91 7330055892
              </a>
            </Button>
          </div>

          <div className="border-t border-border pt-8">
            <div className="mb-5">
              <p className="text-xs font-mono-label text-primary mb-3">Navigation</p>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Projects", href: "#projects" },
                  { label: "Experience", href: "#experience" },
                  { label: "Skills", href: "#skills" },
                  { label: "Contact", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              B.Tech CSE (AI & ML) · SR University, Warangal · CGPA 9.5/10
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

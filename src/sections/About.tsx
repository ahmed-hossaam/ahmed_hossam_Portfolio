import { Section } from "@/components/ui/section";
import { portfolioConfig } from "@/config/portfolioConfig";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/animations/variants";

export function About() {  
  const { personal } = portfolioConfig;
  const { about } = portfolioConfig;

  return (
    <Section id="about" className="bg-background">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <motion.div 
          className="w-full md:w-1/2 relative"
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-border/70 bg-secondary shadow-xl">
            <img src={personal.AboutImage} alt={`${personal.name}, full-stack web developer`} className="absolute inset-0 h-full w-full object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pb-6 pt-20 text-white sm:px-8 sm:pb-8">
              <p className="font-mono text-xs uppercase tracking-[.15em] text-white/70">Tanta, Egypt</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">Ahmed Hossam</p>
              <p className="text-sm text-white/80">Full-stack web developer</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="w-full md:w-1/2"
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary" />
            About Me
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            <span className="text-gradient-primary">I care about the details that make products feel complete</span>.
          </h2>
          
          <div className="space-y-4 text-muted-foreground text-lg mb-8 leading-relaxed">
            {about.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border/50">
            {about.details.map((detail, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-sm uppercase tracking-wider font-semibold text-muted-foreground mb-1 font-mono">
                  {detail.label}
                </span>
                <span className="text-foreground font-medium">
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

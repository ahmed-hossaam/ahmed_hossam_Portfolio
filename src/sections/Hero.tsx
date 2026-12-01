import { motion, useReducedMotion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolioConfig";
import { fadeIn, staggerContainer, floatAnimation } from "@/animations/variants";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Eye, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const { personal, social } = portfolioConfig;
  const shouldReduceMotion = useReducedMotion();

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border-[1px] border-border/20 rounded-full" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border-[1px] border-border/30 rounded-full dashed-border" />
        
        {/* Animated grid background */}
        <div className="absolute inset-0" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            className="lg:col-span-7 flex flex-col items-start"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeIn} className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-card/70 px-3.5 py-2 text-sm font-medium text-muted-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Open to remote full-stack internships
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="mb-6 max-w-[13ch] text-[clamp(2.5rem,7vw,5.8rem)] font-semibold leading-[.98] tracking-[-.065em]">
              <span className="mb-4 block font-mono text-sm font-medium tracking-[.12em] text-primary sm:text-base">FULL-STACK DEVELOPER <span className="text-muted-foreground">/ EGYPT</span></span>
              <span className="block">{personal.name}</span>
              <span className="mt-3 block text-gradient-primary">{personal.title}</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="mb-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {personal.headline}
            </motion.p>
            
            <motion.div variants={fadeIn} className="mb-9 flex w-full flex-col gap-3 min-[390px]:w-auto min-[390px]:flex-row sm:gap-4">
              <Button size="lg" className="h-12 w-full rounded-lg px-6 font-semibold sm:w-auto" onClick={scrollToContact}>
                Get in touch <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex w-full gap-2 min-[390px]:w-auto">
                <Button asChild size="lg" variant="outline" className="h-12 flex-1 rounded-lg px-4 font-semibold sm:flex-none">
                  <a href="/Ahmed_Hossam_Full_Stack_Developer_CV.pdf" target="_blank" rel="noopener noreferrer"><Eye className="mr-2 h-4 w-4" /> View CV</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 flex-1 rounded-lg px-4 font-semibold sm:flex-none">
                  <a href="/Ahmed_Hossam_Full_Stack_Developer_CV.pdf" download="Ahmed_Hossam_Full_Stack_Developer_CV.pdf"><Download className="mr-2 h-4 w-4" /> Download</a>
                </Button>
              </div>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex items-center gap-6 text-muted-foreground">
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:-translate-y-1 transition-all duration-300">
                <Github size={24} />
                <span className="sr-only">GitHub</span>
              </a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all duration-300">
                <Linkedin size={24} />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={`mailto:${social.email}`} className="hover:text-foreground hover:-translate-y-1 transition-all duration-300">
                <Mail size={24} />
                <span className="sr-only">Email</span>
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div animate={shouldReduceMotion ? undefined : floatAnimation} className="group relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[27rem] lg:w-[27rem]">
              {/* Decorative elements behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-20 blur-2xl rounded-full" />
              <div className="absolute -inset-3 rounded-[2rem] border border-border/60" />
              <div className="absolute -inset-6 hidden rounded-[2.5rem] border border-border/35 sm:block" />
              
              <div className="relative h-full w-full rotate-2 overflow-hidden rounded-[1.5rem] border border-border/60 bg-card p-2 shadow-2xl transition-transform duration-500 group-hover:rotate-0">
                <div className="w-full h-full bg-secondary/50 rounded-xl overflow-hidden">
                  <img 
                    src={personal.profileImage} 
                    alt={personal.name}
                  className="w-full h-full object-cover object-top transition-all duration-500"/>
                </div>
              </div>
              
              {/* Floating skill tags */}
              <motion.div 
                className="glass-panel absolute -right-2 top-8 rounded-lg border-primary/20 px-3 py-2 font-mono text-xs font-semibold text-primary shadow-md sm:-right-8 sm:top-12 sm:px-4 sm:text-sm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
              >
                React.js
              </motion.div>
              <motion.div 
                className="glass-panel absolute -left-2 bottom-20 rounded-lg border-accent/20 px-3 py-2 font-mono text-xs font-semibold text-accent shadow-md sm:-left-8 sm:bottom-24 sm:px-4 sm:text-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
              >
                Laravel
              </motion.div>
              <motion.div 
                className="glass-panel absolute bottom-0 right-2 rounded-lg border-border/50 px-3 py-2 font-mono text-xs font-semibold shadow-lg sm:-bottom-6 sm:right-4 sm:px-4 sm:text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
              >
                Node.js
              </motion.div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
          animate={shouldReduceMotion ? undefined : { height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
          transition={shouldReduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}

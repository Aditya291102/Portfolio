import { motion } from "framer-motion";
import { Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center mb-12">
            <Target className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-4xl lg:text-5xl font-bold text-center">Career Objective</h2>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 shadow-xl backdrop-blur-sm">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Motivated and detail-oriented final-year MCA student with a strong foundation in software 
              development and a keen interest in Artificial Intelligence. Seeking a Software Developer 
              or AI Engineering role to apply technical knowledge and contribute to impactful projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

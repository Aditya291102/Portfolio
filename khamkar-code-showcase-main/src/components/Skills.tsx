import { motion } from "framer-motion";
import { Code2, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const technicalSkills = ["Java", "Python", "C", "Machine Learning", "Firebase", "MySQL"];
const softSkills = ["Problem Solving", "Team Collaboration", "Adaptability", "Time Management", "Communication"];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-12">Skills</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-6 lg:p-8 shadow-lg backdrop-blur-sm"
            >
              <div className="flex items-center mb-6">
                <Code2 className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-2xl font-bold">Technical Skills</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Badge className="px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-primary-foreground">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-6 lg:p-8 shadow-lg backdrop-blur-sm"
            >
              <div className="flex items-center mb-6">
                <Lightbulb className="w-6 h-6 text-accent mr-3" />
                <h3 className="text-2xl font-bold">Soft Skills</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Badge className="px-4 py-2 text-sm bg-accent hover:bg-accent/90 text-accent-foreground">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

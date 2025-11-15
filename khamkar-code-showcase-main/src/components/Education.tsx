import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Sinhgad Institute of Management, Pune",
    period: "2024 – 2026",
    cgpa: "8.23",
  },
  {
    degree: "Bachelor of Computer Science (BCS)",
    institution: "BPHE Society's Ahmednagar College, Ahmednagar",
    period: "2021 – 2024",
    cgpa: "9.21",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-12">
            <GraduationCap className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-4xl lg:text-5xl font-bold text-center">Education</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-card border border-border rounded-xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-shadow backdrop-blur-sm">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary mb-2 lg:mb-0">{edu.degree}</h3>
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm w-fit">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                  <p className="text-lg text-foreground mb-2">{edu.institution}</p>
                  <p className="text-muted-foreground">{edu.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

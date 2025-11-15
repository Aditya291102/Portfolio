import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const certifications = [
  {
    title: "160 Days of Problem Solving",
    issuer: "GeeksforGeeks",
    year: "2025",
    icon: "🏆",
    type: "image" as const,
    src: "/assets/certificates/gfg-160days.jpg",
  },
  {
    title: "Java Programming",
    issuer: "Udemy",
    year: "2025–2026",
    icon: "☕",
    type: "pdf" as const,
    src: "/Java_Certificate.pdf",
  },
  {
    title: "React (MERN Stack) Development",
    issuer: "Udemy",
    year: "2025",
    icon: "🚀",
    type: "pdf" as const,
    src: "/React_Certificate.pdf",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-12">
            <Award className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-4xl lg:text-5xl font-bold text-center">Certifications</h2>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border backdrop-blur-sm h-full cursor-pointer">
                      <CardHeader>
                        <div className="text-5xl mb-4 text-center">{cert.icon}</div>
                        <CardTitle className="text-lg text-center">{cert.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="text-muted-foreground mb-2">{cert.issuer}</p>
                        <p className="text-sm text-accent font-semibold">{cert.year}</p>
                        <p className="text-xs text-muted-foreground mt-2">Click to view certificate</p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                    <DialogHeader>
                      <DialogTitle>{cert.title}</DialogTitle>
                    </DialogHeader>
                    <div className="mt-4">
                      {cert.type === "pdf" ? (
                        <iframe
                          src={cert.src}
                          title={`${cert.title} Certificate`}
                          className="w-full h-[70vh] rounded-lg border border-border"
                        />
                      ) : (
                        <img
                          src={cert.src}
                          alt={`${cert.title} Certificate`}
                          className="w-full h-auto rounded-lg"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/placeholder.svg";
                          }}
                        />
                      )}
                      <div className="mt-4 text-center">
                        <p className="text-muted-foreground">{cert.issuer}</p>
                        <p className="text-sm text-accent font-semibold">{cert.year}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

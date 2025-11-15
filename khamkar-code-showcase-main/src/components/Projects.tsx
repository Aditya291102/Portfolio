import { motion } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const projects = [
  {
    title: "BitLynk – Offline Payment System",
    status: "Under Development",
    technologies: ["TypeScript", "React Native", "Firebase"],
    description: "A revolutionary offline payment solution enabling secure transactions without internet connectivity.",
    features: [
      "Offline payments using Bluetooth technology",
      "Local transaction storage for reliability",
      "Automatic cloud sync when internet is available",
      "Secure peer-to-peer transactions",
    ],
    image: "📱",
  },
  {
    title: "Chat with PDF Notes System",
    status: "Completed",
    technologies: ["Python", "Flask", "LangChain", "GPT4All", "FAISS", "HuggingFace", "HTML/CSS/JS"],
    description: "An AI-powered system that allows interactive conversations with PDF documents using local AI models.",
    features: [
      "Upload and preview PDF files",
      "Local AI interaction using GPT4All",
      "Vector search with FAISS for accurate retrieval",
      "Real-time chat interface",
      "Clear chat option for new sessions",
    ],
    image: "📄",
  },
  {
    title: "Cryptography Project",
    status: "Completed",
    technologies: ["Java", "Swing", "JCE", "NetBeans 8.2"],
    description: "A GUI-based encryption and decryption tool demonstrating secure communication principles.",
    features: [
      "User-friendly GUI built with Java Swing",
      "Encryption & decryption functionality",
      "Symmetric key algorithm implementation",
      "Demonstrated secure communication protocols",
    ],
    image: "🔐",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-12">
            <FolderGit2 className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-4xl lg:text-5xl font-bold text-center">Key Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border backdrop-blur-sm h-full">
                      <CardHeader>
                        <div className="text-6xl mb-4">{project.image}</div>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-xl">{project.title}</CardTitle>
                          <Badge variant={project.status === "Completed" ? "default" : "secondary"} className="ml-2">
                            {project.status}
                          </Badge>
                        </div>
                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.technologies.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <div className="text-6xl mb-4">{project.image}</div>
                      <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                      <DialogDescription className="text-base">{project.description}</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-lg">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} className="bg-primary text-primary-foreground">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-lg">Key Features</h4>
                        <ul className="space-y-2">
                          {project.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-primary mr-2">•</span>
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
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

export default Projects;

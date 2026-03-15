import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Code2, Globe, Server, Brain, Wrench, Database,
  FileCode, Cloud, GitBranch, Cpu, Layers, Zap,
  Box, Palette, Terminal, Smartphone, Workflow, Sparkles
} from 'lucide-react';

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "C++", icon: Terminal },
      { name: "Python", icon: FileCode },
      { name: "JavaScript", icon: Zap },
      { name: "TypeScript", icon: FileCode },
      { name: "SQL", icon: Database },
      { name: "Java", icon: Cpu },
    ],
  },
  {
    title: "Frontend",
    icon: Globe,
    skills: [
      { name: "React.js", icon: Layers },
      { name: "Next.js", icon: Box },
      { name: "React Native", icon: Smartphone },
      { name: "Tailwind CSS", icon: Palette },
      { name: "Redux", icon: Workflow },
      { name: "Framer Motion", icon: Sparkles },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Zap },
      { name: "FastAPI", icon: Cpu },
      { name: "Hono", icon: Zap },
      { name: "Socket.IO", icon: Workflow },
      { name: "RESTful APIs", icon: Cloud },
    ],
  },
  {
    title: "AI/ML",
    icon: Brain,
    skills: [
      { name: "TensorFlow", icon: Brain },
      { name: "Keras", icon: Layers },
      { name: "LSTM/CNN", icon: Cpu },
      { name: "NLP", icon: FileCode },
      { name: "Transformers", icon: Sparkles },
      { name: "LangChain", icon: Workflow },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: Database },
      { name: "Supabase", icon: Cloud },
      { name: "Prisma ORM", icon: Layers },
      { name: "PostgreSQL", icon: Database },
      { name: "ChromaDB", icon: Box },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git/GitHub", icon: GitBranch },
      { name: "Docker", icon: Box },
      { name: "Vercel", icon: Cloud },
      { name: "AWS", icon: Cloud },
      { name: "Linux", icon: Terminal },
    ],
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute inset-0 grid-background opacity-10" />
      
      <div ref={ref} className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle mx-auto mt-4">
            A comprehensive toolkit I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card-hover p-6 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="skill-icon">
                  <category.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>

              {/* Skills as icon grid */}
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/30 hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all duration-300 group/skill"
                  >
                    <skill.icon 
                      size={20} 
                      className="text-muted-foreground group-hover/skill:text-primary transition-colors" 
                    />
                    <span className="text-xs text-muted-foreground group-hover/skill:text-foreground text-center transition-colors leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

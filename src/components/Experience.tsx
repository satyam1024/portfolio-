import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Calendar, MapPin, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: "Technology Apprentice",
    company: "Morgan Stanley",
    location: "Mumbai, India",
    period: "Aug 2025 – Present",
    type: "Full-time",
    description: [
      "Built POC MCP (Model Context Protocol) application for natural language to SQL translation across 100+ tables using open-source LLaMA LLMs and RAG with schema, table, and column embeddings.",
      "Engineered FastAPI backend with fastmcp integrating SQL validation, hallucination prevention, and query reasoning/explanations for production-ready query safety.",
      "Developed TypeScript/React frontend with secure authentication and per-user chat history, enabling context-aware multi-turn conversations.",
    ],
    skills: ["FastAPI", "LLaMA", "RAG", "React", "TypeScript"],
    color: "primary"
  },
  {
    title: "Fullstack Developer Intern",
    company: "Weblse",
    location: "Dehradun, India",
    period: "Jan 2025 – May 2025",
    type: "Internship",
    description: [
      "Engineered RESTful APIs with Node.js and Hono for secure, role-based data access; implemented authentication middleware and designed responsive admin dashboards using Next.js and Tailwind CSS.",
      "Refactored legacy codebase to implement role-specific routing (user, admin, moderator) and integrated Next.js frontend with backend APIs; reduced critical bugs by 30%.",
      "Optimized API endpoints and MongoDB data models with Prisma ORM, leveraging TanStack Query to decrease average response time by 20% for 1,000+ daily users.",
    ],
    skills: ["Node.js", "Hono", "Next.js", "Prisma", "MongoDB"],
    color: "secondary"
  },
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />
      
      <div ref={ref} className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Where I've Worked</h2>
          <p className="section-subtitle mx-auto mt-4">
            My professional journey in building enterprise solutions and web applications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-${exp.color} border-4 border-background z-10`}>
                <div className={`absolute inset-0 rounded-full bg-${exp.color} animate-ping opacity-50`} />
              </div>

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-card-hover p-6 md:p-8"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-${exp.color}/10 text-${exp.color} border border-${exp.color}/20 mb-3`}>
                        {exp.type}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">{exp.title}</h3>
                      <div className="flex items-center gap-2 mt-2 text-primary">
                        <Building2 size={16} />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-3 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="text-primary mt-1.5">▹</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="tech-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

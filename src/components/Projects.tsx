import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, ExternalLink, Folder, Star } from 'lucide-react';

const projects = [
  {
    title: "MCP SQL App",
    description: "Natural language to SQL translation using LLaMA LLMs and RAG architecture",
    bullets: [
      "Built POC MCP application for NL-to-SQL across 100+ tables",
      "Integrated hallucination prevention and query reasoning",
      "Context-aware multi-turn conversations with FastAPI"
    ],
    tech: ["FastAPI", "LLaMA", "RAG", "React", "TypeScript"],
    github: "https://github.com/satyam1024",
    live: "#",
    featured: true,
    metric: "100+ Tables"
  },
  {
    title: "Nifty 50 Stock Prediction",
    description: "LSTM-based model for accurate stock price predictions using 16 years of data",
    bullets: [
      "Achieved MSE: 0.000189 and R²: 0.969 accuracy",
      "Calculated advanced features: Garman-Klass volatility, RSI",
      "Visualized 16-year stock patterns with Matplotlib"
    ],
    tech: ["Python", "Keras", "LSTM", "Matplotlib"],
    github: "https://github.com/satyam1024",
    featured: true,
    metric: "R² 0.969"
  },
  {
    title: "News Sentiment Analysis",
    description: "Hybrid CNN-LSTM model for sentiment classification with 99.5% accuracy",
    bullets: [
      "Analyzed 5000+ news entries dataset",
      "Applied NLP: tokenization, stop-word removal, lemmatization",
      "Achieved 99.5% classification accuracy"
    ],
    tech: ["Python", "Keras", "LSTM", "CNN", "NLP"],
    github: "https://github.com/satyam1024",
    featured: true,
    metric: "99.5% Acc"
  },
  {
    title: "RideBuddy",
    description: "Cross-platform ride-sharing app with real-time synchronization",
    bullets: [
      "Supports 10,000+ monthly active users",
      "Sub-600ms latency real-time sync with Supabase",
      "Secure authentication with Clerk integration"
    ],
    tech: ["React Native", "Supabase", "Clerk", "Geoapify"],
    github: "https://github.com/satyam1024",
    live: "#",
    featured: true,
    metric: "10K+ Users"
  },
  {
    title: "Multiplayer UNO Game",
    description: "Real-time multiplayer card game with AI opponents",
    bullets: [
      "Supports up to 3 AI opponents in single-player",
      "Achieved <100ms latency with Socket.IO",
      "Live chat and real-time game synchronization"
    ],
    tech: ["React", "Node.js", "Socket.IO", "Express"],
    github: "https://github.com/satyam1024",
    live: "#",
    metric: "<100ms"
  },
  {
    title: "Text2Scenery",
    description: "StackGAN-based text-to-image model generating 256x256 landscapes",
    bullets: [
      "Two-stage generator: 64x64 → 256x256 resolution",
      "Trained on 10,000 images with ViT-GPT2 captions",
      "Generates landscapes from text descriptions"
    ],
    tech: ["TensorFlow", "Keras", "GANs", "Python"],
    github: "https://github.com/satyam1024",
    metric: "256x256"
  },
  {
    title: "Zoom Clone",
    description: "Video conferencing platform with recording and screen sharing",
    bullets: [
      "Recording, screen sharing, participant controls",
      "Secure auth via Clerk, real-time with GetStream",
      "Responsive UI with personal meeting rooms"
    ],
    tech: ["Next.js", "TypeScript", "Clerk", "GetStream"],
    github: "https://github.com/satyam1024",
    live: "#"
  },
  {
    title: "Emotion Detection",
    description: "CNN model for real-time facial emotion classification",
    bullets: [
      "Classifies 7 emotion categories",
      "97.18% training, 80.16% validation accuracy",
      "Real-time webcam prediction with OpenCV"
    ],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
    github: "https://github.com/satyam1024",
    metric: "80% Val Acc"
  },
  {
    title: "YouTube Summarizer",
    description: "Web app that extracts and summarizes YouTube video transcripts",
    bullets: [
      "Extracts video transcripts via YouTube API",
      "Generates summaries under 30 seconds with OpenAI",
      "Clean React/Tailwind interface"
    ],
    tech: ["React", "Tailwind", "OpenAI", "Node.js"],
    github: "https://github.com/satyam1024",
    live: "#",
    metric: "<30s"
  },
  {
    title: "2D Metaverse",
    description: "Multiplayer virtual world with real-time chat and interactions",
    bullets: [
      "Room system for different virtual spaces",
      "Under 50ms player movement latency",
      "Under 200ms load time deployment"
    ],
    tech: ["React", "WebSockets", "Tailwind"],
    github: "https://github.com/satyam1024",
    live: "#",
    metric: "<50ms"
  },
  {
    title: "Event Management System",
    description: "Accessibility-focused event system for Samarthanam Trust",
    bullets: [
      "AI-powered gesture navigation with TensorFlow",
      "Volunteer recommendation engine",
      "Built in 8-day sprint with 6-member team"
    ],
    tech: ["React", "Node.js", "TensorFlow", "MongoDB"],
    github: "https://github.com/satyam1024",
    live: "#"
  },
  {
    title: "Semantic Book Recommender",
    description: "LLM-powered book discovery with emotional tone matching",
    bullets: [
      "7,000+ titles with ChromaDB vector search",
      "MiniLM embeddings for semantic similarity",
      "Transformer-based emotion classifier"
    ],
    tech: ["Python", "LangChain", "ChromaDB", "Gradio"],
    github: "https://github.com/satyam1024",
    metric: "7K+ Titles"
  },
  {
    title: "Next Destination",
    description: "Travel app for discovering nearby restaurants and attractions",
    bullets: [
      "Finds 30+ spots within 10-20km radius",
      "Interactive map with real-time pins",
      "Data display within 3 seconds"
    ],
    tech: ["React", "Node.js", "Maps API"],
    github: "https://github.com/satyam1024",
    live: "#",
    metric: "<3s Load"
  },
  {
    title: "Real Estate App",
    description: "Cross-platform property browsing app with bookmarking",
    bullets: [
      "Appwrite for auth, database, and storage",
      "NativeWind for seamless UI styling",
      "Expo Router for optimized navigation"
    ],
    tech: ["React Native", "Appwrite", "NativeWind", "Expo"],
    github: "https://github.com/satyam1024"
  },
  {
    title: "NTFS File Recovery",
    description: "File recovery application analyzing Master File Table",
    bullets: [
      "Restores lost/deleted files via MFT analysis",
      "Advanced parsing for non-resident attributes",
      "Handles volumes exceeding 500GB efficiently"
    ],
    tech: ["C++", "Windows API"],
    github: "https://github.com/satyam1024",
    metric: "500GB+"
  },
  {
    title: "Quick Bite",
    description: "Interactive food showcase website with review carousel",
    bullets: [
      "16 unique food items with responsive layout",
      "5-star review carousel with 20+ testimonials",
      "Contact form with input validation"
    ],
    tech: ["HTML", "CSS", "JavaScript", "Swiper.js"],
    github: "https://github.com/satyam1024",
    live: "#"
  }
];

const categories = ["All", "Featured", "AI/ML", "Web", "Mobile"];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = projects.filter(project => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Featured") return project.featured;
    if (activeFilter === "AI/ML") return project.tech.some(t => 
      ["Python", "TensorFlow", "Keras", "LSTM", "CNN", "NLP", "LangChain", "GANs", "LLaMA", "RAG"].includes(t)
    );
    if (activeFilter === "Web") return project.tech.some(t => 
      ["React", "Next.js", "Node.js", "TypeScript"].includes(t)
    );
    if (activeFilter === "Mobile") return project.tech.some(t => 
      ["React Native", "Expo"].includes(t)
    );
    return true;
  });

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />
      
      <div ref={ref} className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle mx-auto mt-4">
            A collection of projects showcasing my skills in AI/ML, fullstack development, and more
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveFilter(category);
                setShowAll(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="glass-card-hover h-full p-6 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Folder size={24} />
                  </div>
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Featured Badge */}
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-4 flex-grow">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2 text-xs text-muted-foreground">
                      <span className="text-primary mt-0.5">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Metric Badge */}
                {project.metric && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
                      {project.metric}
                    </span>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More Button */}
        {filteredProjects.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 rounded-full border border-primary/50 text-foreground font-medium hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              {showAll ? 'Show Less' : `Show All ${filteredProjects.length} Projects`}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Brain, Coffee, Gamepad2 } from 'lucide-react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: Code2, label: "Full Stack Dev", value: "4+ Years" },
    { icon: Brain, label: "AI/ML Projects", value: "10+" },
    { icon: Coffee, label: "CGPA", value: "8.82/10" },
    { icon: Gamepad2, label: "Global Rank", value: "#253" },
  ];

  return (
    <section id="about" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div ref={ref} className="relative section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-xl" />
              <div className="absolute -inset-1 bg-gradient-to-br from-primary to-secondary rounded-2xl opacity-20" />
              
              {/* Photo placeholder */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-card">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-5xl font-bold text-primary-foreground">SK</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Profile Photo</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-4 -bottom-4 glass-card px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium gradient-text-static">Available for hire ✨</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="section-title mb-6">
              Turning Ideas Into<br />
              <span className="text-foreground">Digital Reality</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm <span className="text-foreground font-medium">Satyam Kathait</span>, a Computer Science Engineering student at Graphic Era Hill University, originally from Kotdwara. My journey in tech started with programming languages like C++, Python, and JavaScript, which laid a solid foundation for my transition into web development.
              </p>
              <p>
                Over time, I've built several full-stack projects using the <span className="text-primary">MERN stack</span>, <span className="text-primary">Next.js</span>, and <span className="text-primary">Tailwind CSS</span> — including a travel advisor, a multiplayer UNO game, and a video conferencing app.
              </p>
              <p>
                To diversify my skill set, I pursued electives in <span className="text-secondary">Artificial Intelligence</span>, where I explored domains like Computer Vision, NLP, and Generative AI. Using TensorFlow, I applied these concepts to hands-on projects such as an emotion detection system and a text-to-image generator.
              </p>
              <p>
                When I'm not coding, you'll probably find me playing <span className="text-foreground">chess</span> or diving into a good <span className="text-foreground">novel</span>.
              </p>
            </div>

            {/* Highlight Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="glass-card p-4 text-center group hover:border-primary/30 transition-all duration-300"
                >
                  <item.icon className="w-6 h-6 mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" />
                  <p className="text-xl font-bold text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

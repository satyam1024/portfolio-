import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Medal, Users, Code, Sparkles } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: "Morgan Stanley Code to Give 2025",
    description: "Selected from 50,000+ participants to develop a tech solution for Samarthanam Trust for the Disabled. Delivered a working product in 8 days as part of a six-member team.",
    metric: "Top from 50K+",
    color: "primary"
  },
  {
    icon: Code,
    title: "TCS CodeVita XII",
    description: "Ranked 253 globally in TCS's premier international competitive coding contest, competing against thousands of programmers worldwide.",
    metric: "Global Rank #253",
    color: "secondary"
  },
  {
    icon: Award,
    title: "Microsoft SEFA 2024",
    description: "Chosen for the Microsoft Student Evangelism For Awareness program, recognizing technical merit and leadership potential.",
    metric: "Selected",
    color: "primary"
  },
  {
    icon: Sparkles,
    title: "Hacktoberfest Contributor",
    description: "Active open-source contributor through Hacktoberfest and various other programs, contributing to multiple repositories and projects.",
    metric: "Open Source",
    color: "secondary"
  },
];

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="relative py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      
      <div ref={ref} className="relative section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle mx-auto mt-4">
            Milestones that reflect my passion and commitment to continuous growth
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card-hover p-6 md:p-8 h-full">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 p-3 rounded-2xl bg-${achievement.color}/10 border border-${achievement.color}/20 group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon size={28} className={`text-${achievement.color}`} />
                  </div>

                  <div className="flex-grow">
                    {/* Metric Badge */}
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-${achievement.color}/10 text-${achievement.color} border border-${achievement.color}/20 mb-3`}>
                      {achievement.metric}
                    </span>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { label: "Projects Completed", value: "16+" },
            { label: "Technologies Used", value: "25+" },
            { label: "Years of Experience", value: "4+" },
            { label: "Problems Solved", value: "500+" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center group hover:border-primary/30 transition-all"
            >
              <p className="text-3xl md:text-4xl font-bold gradient-text-static mb-2">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { Trophy, Clock, Star, Zap } from "lucide-react";

const stats = [
  { icon: Trophy, value: "200+", label: "Projects Completed" },
  { icon: Clock, value: "24hr", label: "Fast Turnaround" },
  { icon: Star, value: "50+", label: "Teams Served" },
  { icon: Zap, value: "100%", label: "Satisfaction" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-heading text-sm tracking-[0.3em] uppercase text-primary mb-3">About Us</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-6">
              Built For <span className="text-gradient">Athletes</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              GameMedo is a sports-focused creative studio specializing in graphic design and video editing for school athletics. We work with Varsity, JV, High School, and Junior High teams to create professional-grade content that rivals college and pro programs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From game day graphics to cinematic highlight reels, we make your program stand out. Every design is crafted to build school pride, recruit athletes, and create lasting memories.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 text-center"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="font-heading text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-xs mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

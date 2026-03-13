import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto text-center max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-5xl font-bold uppercase mb-6"
        >
          Ready to <span className="text-gradient">Level Up</span> Your Brand?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-8"
        >
          Let's create game-day graphics that make your team stand out.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          href="#booking"
          className="inline-block bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase px-10 py-4 rounded glow-orange hover:brightness-110 transition"
        >
          Get Started Now →
        </motion.a>
      </div>
    </section>
  );
};

export default CTASection;
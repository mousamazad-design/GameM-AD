import { motion } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "Choose a Package",
    description: "Pick the plan that fits your team's needs and budget.",
  },
  {
    num: "2",
    title: "Send Your Assets",
    description: "Share your team roster, logo, photos, and color preferences.",
  },
  {
    num: "3",
    title: "Receive Your Content",
    description: "Get your professional graphics or video delivered game-day ready.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4">How It Works</h2>
          <p className="text-muted-foreground">Three simple steps to elite sports content.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground font-heading text-xl font-bold flex items-center justify-center mb-5 glow-orange">
                {step.num}
              </div>
              <h3 className="font-heading text-lg font-semibold uppercase mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

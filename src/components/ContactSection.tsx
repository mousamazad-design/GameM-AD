import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-secondary relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-primary mb-3">Get In Touch</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4">
            Ready To <span className="text-gradient">Level Up</span>?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Let's create something epic for your team. Reach out and let's discuss your next project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-lg p-8 md:p-10"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-secondary border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-secondary border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Team / School
              </label>
              <input
                type="text"
                placeholder="e.g. Lincoln High School Varsity Football"
                className="w-full bg-secondary border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full bg-secondary border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase py-4 rounded glow-orange hover:brightness-110 transition"
            >
              Send Message
            </button>
          </form>

          <div className="flex flex-col sm:flex-row gap-6 mt-8 pt-8 border-t border-border">
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <Mail className="w-4 h-4 text-primary" />
              <span>hello@gamemedo.com</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Available Nationwide</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How fast will I get my designs or videos?",
    a: "Turnaround depends on your package — Basic is 2–3 days, Standard is 1–2 days, and Premium includes same-day delivery. Rush orders are always available.",
  },
  {
    q: "Can I request revisions?",
    a: "Absolutely! Basic includes 1 revision, Standard includes 2, and Premium comes with unlimited revisions until you're 100% satisfied.",
  },
  {
    q: "What file formats do you deliver?",
    a: "We deliver in all common formats — PNG, JPG, PDF for graphics, and MP4, MOV for videos. We can also provide files optimized for social media, print, or jumbotron displays.",
  },
  {
    q: "Can we use the content at games and events?",
    a: "Yes! All content is yours to use however you'd like — at games, on social media, for recruiting, on your school website, or printed as posters and banners.",
  },
  {
    q: "What sports do you work with?",
    a: "We work with all sports — football, basketball, soccer, baseball, volleyball, track, cheer, swimming, wrestling, and more. If your sport isn't listed, we still got you!",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-heading text-sm md:text-base font-semibold uppercase pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

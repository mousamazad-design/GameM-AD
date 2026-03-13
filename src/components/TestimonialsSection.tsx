import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";

const testimonials = [
  {
    quote: "Our players were hyped! The graphics GameMedo created set the tone for every home game. Best investment we made all season.",
    name: "Coach Martinez",
    school: "Lincoln High School",
  },
  {
    quote: "The highlight videos and player spotlights were absolutely professional. Parents and fans loved it.",
    name: "AD Johnson",
    school: "Westfield Academy",
  },
  {
    quote: "GameMedo transformed our team's brand. We've already ordered for next season. Incredible quality and turnaround.",
    name: "Coach Davis",
    school: "Riverside High",
  },
];

const TestimonialsSection = () => {
  const [testimonialsData, setTestimonialsData] = useState(testimonials);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "content", "main");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().testimonials) {
          setTestimonialsData(docSnap.data().testimonials);
        }
      } catch (error) {
        console.error("Error fetching testimonials content:", error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonialsData.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div>
                <p className="font-heading text-sm font-semibold uppercase">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.school}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import heroBg from "@/assets/hero-bg.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import { Play } from "lucide-react";

const samples = [
{ image: portfolio1, label: "Basketball Highlight" },
{ image: portfolio2, label: "Football Action" },
{ image: portfolio3, label: "Team Poster" },
{ image: portfolio4, label: "Team Branding" },
{ image: portfolio5, label: "Baseball Spotlight" },
{ image: portfolio6, label: "Soccer Portrait" }];


const HeroSection = () => {
  const [heroContent, setHeroContent] = useState({
    titleStart: "You Own The Game, ",
    titleHighlight: "Medo Elevates Your Fame",
    subtitle: "Premium sports graphic design and video editing for high school & varsity teams — fast, affordable, and game-day ready.",
    ctaText: "View Packages"
  });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "content", "main");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().hero) {
          setHeroContent(docSnap.data().hero);
        }
      } catch (error) {
        console.error("Error fetching hero content:", error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 md:pt-32">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-6">

          <span className="text-[10px] sm:text-xs font-heading tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary border border-primary/30 px-3 sm:px-4 py-2 rounded-full bg-secondary">TRUSTED BY 50+ HIGH SCHOOL & VARSITY TEAMS
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-heading sm:text-5xl md:text-7xl font-bold uppercase leading-[0.95] tracking-tight mb-6 text-4xl lg:text-7xl">
          {heroContent.titleStart || "You Own The Game, "}
          <span className="text-gradient">{heroContent.titleHighlight || "Medo Elevates Your Fame"}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 px-2">

          {heroContent.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">

          <a
            href="#portfolio"
            className="inline-flex items-center justify-center gap-2 border border-foreground/20 text-foreground font-heading text-sm tracking-widest uppercase px-8 py-4 rounded hover:border-primary hover:text-primary transition">

            <Play className="w-4 h-4" />
            View Samples
          </a>
          <a
            href="#contact"
            className="bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase px-8 py-4 rounded glow-orange hover:brightness-110 transition inline-flex items-center justify-center gap-2">

            {heroContent.ctaText}
            <span>→</span>
          </a>
        </motion.div>
      </div>

      {/* Showcase grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 container mx-auto px-4 mt-16 mb-8 max-w-5xl">

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 rounded-xl overflow-hidden border border-border bg-card p-3">
          {samples.map((sample, i) =>
          <div key={i} className="relative group cursor-pointer overflow-hidden rounded-lg">
              <img
              src={sample.image}
              alt={sample.label}
              className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" />

              {i === 2 &&
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60">
                  <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-2">
                    <Play className="w-6 h-6 text-primary fill-primary" />
                  </div>
                  <span className="text-foreground font-heading text-xs tracking-widest uppercase">Watch Sample</span>
                </div>
            }
            </div>
          )}
        </div>
      </motion.div>
    </section>);

};

export default HeroSection;
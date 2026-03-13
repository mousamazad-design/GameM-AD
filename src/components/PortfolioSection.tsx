import { motion } from "framer-motion";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const works = [
  { image: portfolio1, title: "Player Highlight Graphic", category: "Graphic Design" },
  { image: portfolio2, title: "Game Day Hype Video", category: "Video Editing" },
  { image: portfolio3, title: "Varsity Team Poster", category: "Team Branding" },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding bg-secondary relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-primary mb-3">Our Work</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase">Portfolio</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {works.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
            >
              <img
                src={work.image}
                alt={work.title}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="text-primary text-xs font-heading tracking-widest uppercase">{work.category}</p>
                  <h3 className="font-heading text-lg font-bold uppercase">{work.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

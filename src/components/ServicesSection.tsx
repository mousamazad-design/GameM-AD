import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Palette, Film, Image, Users, LucideIcon } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";

const services = [
  {
    icon: Palette,
    title: "Game Day Graphics",
    description: "Eye-catching matchday posters, social media graphics, and schedule releases that hype up your fans.",
  },
  {
    icon: Film,
    title: "Highlight Videos",
    description: "Cinematic highlight reels and hype videos with professional editing, transitions, and music.",
  },
  {
    icon: Image,
    title: "Player Spotlights",
    description: "Individual player graphics and senior night designs that celebrate your athletes' achievements.",
  },
  {
    icon: Users,
    title: "Team Branding",
    description: "Complete visual identity packages including logos, banners, and consistent team branding across all platforms.",
  },
];

const iconMap: Record<string, LucideIcon> = {
  "Game Day Graphics": Palette,
  "Highlight Tapes": Film,
  "Highlight Videos": Film,
  "Player Spotlights": Image,
  "Team Branding": Users,
};

const ServicesSection = () => {
  const [servicesData, setServicesData] = useState(services);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "content", "main");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().services) {
          // Merge Firebase data with local icon mapping
          const fbServices = docSnap.data().services;
          const mergedServices = fbServices.map((fbService: any, index: number) => {
             // Fallback to local service data for icon if title doesn't map perfectly
             const localService = services[index] || services[0];
             const IconComponent = iconMap[fbService.title] || localService.icon;

             return {
               title: fbService.title,
               description: fbService.description,
               icon: IconComponent
             }
          });
          setServicesData(mergedServices);
        }
      } catch (error) {
        console.error("Error fetching services content:", error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section id="services" className="section-padding bg-background relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-primary mb-3">What We Do</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase">Our Services</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold uppercase mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

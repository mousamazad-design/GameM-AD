import { useState, useEffect } from "react";
import logo from "@/assets/logo.jpg";
import { Instagram, Youtube, LucideIcon } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.78 1.54V6.84a4.84 4.84 0 0 1-1.02-.15Z"/>
  </svg>
);

const socialLinks = [
  { platform: "Instagram", href: "https://instagram.com/gamemedo" },
  { platform: "TikTok", href: "https://tiktok.com/@gamemedo" },
  { platform: "YouTube", href: "https://youtube.com/@gamemedo" },
];

const iconMap: Record<string, React.FC<any>> = {
  "Instagram": Instagram,
  "TikTok": TikTokIcon,
  "YouTube": Youtube,
};

const Footer = () => {
  const [linksData, setLinksData] = useState(socialLinks);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "content", "main");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().socialLinks) {
          setLinksData(docSnap.data().socialLinks);
        }
      } catch (error) {
        console.error("Error fetching social link content:", error);
      }
    };
    fetchContent();
  }, []);

  return (
    <footer className="bg-background border-t border-border py-10 px-4">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="GameMedo" className="h-8 w-8 rounded-full" />
          <span className="font-heading text-lg font-bold tracking-wider text-foreground">
            GAME<span className="text-primary">MEDO</span>
          </span>
        </div>

        <div className="flex gap-6">
          {["Services", "Pricing", "Book A Call"].map((link) => (
            <a
              key={link}
              href={`#${link === "Book A Call" ? "booking" : link.toLowerCase()}`}
              className="text-muted-foreground text-sm hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {linksData.map(({ platform, href }) => {
            const Icon = iconMap[platform] || Instagram; // Fallback to Instagram icon if unknown
            return (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform}
                className="text-muted-foreground hover:text-primary transition-colors"
                title={platform}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} GameMedo. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

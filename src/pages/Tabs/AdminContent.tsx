import { useState, useEffect } from "react";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { Loader2, Save, Wand2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const defaultContent = {
  hero: {
    titleStart: "You Own The Game, ",
    titleHighlight: "Medo Elevates Your Fame",
    subtitle: "Premium sports graphic design and video editing for high school & varsity teams — fast, affordable, and game-day ready.",
    ctaText: "View Packages"
  },
  services: [
    {
      title: "Game Day Graphics",
      description: "Eye-catching matchday posters, social media graphics, and schedule releases that hype up your fans."
    },
    {
      title: "Highlight Tapes",
      description: "Professional video editing that turns raw footage into jaw-dropping highlight reels for recruits and social media."
    },
    {
      title: "Team Branding",
      description: "From logo modernization to complete brand identity packages, we make your team look like the pros."
    },
    {
      title: "Player Spotlights",
      description: "Individual player graphics and senior night designs that celebrate your athletes' achievements."
    }
  ],
  pricing: [
    {
      name: "Basic",
      price: "$99",
      unit: "/ project",
      features: "One graphic design or short edit, Standard style template, 2–3 day delivery, HD quality (1080p), One revision"
    },
    {
      name: "Standard",
      price: "$199",
      unit: "/ project",
      features: "Custom style & transitions, Team colors & logo integration, 1–2 day delivery, HD + 4K quality, Two revisions, Background music included"
    },
    {
      name: "Premium",
      price: "$349",
      unit: "/ project",
      features: "Fully customized design package, Priority same-day delivery, Multiple formats (social, print, video), Unlimited revisions, Background music, Individual player highlights"
    }
  ],
  testimonials: [
    {
      quote: "Our players were hyped! The graphics GameMedo created set the tone for every home game. Best investment we made all season.",
      name: "Coach Martinez",
      school: "Lincoln High School"
    },
    {
      quote: "The highlight videos and player spotlights were absolutely professional. Parents and fans loved it.",
      name: "AD Johnson",
      school: "Westfield Academy"
    },
    {
      quote: "GameMedo transformed our team's brand. We've already ordered for next season. Incredible quality and turnaround.",
      name: "Coach Davis",
      school: "Riverside High"
    }
  ],
  socialLinks: [
    { platform: "Instagram", href: "https://instagram.com/gamemedo" },
    { platform: "TikTok", href: "https://tiktok.com/@gamemedo" },
    { platform: "YouTube", href: "https://youtube.com/@gamemedo" }
  ]
};

const AdminContent = () => {
  const [content, setContent] = useState<any>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const docRef = doc(db, "content", "main");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setContent({
          ...defaultContent,
          ...data,
          hero: { ...defaultContent.hero, ...(data.hero || {}) },
          services: data.services || defaultContent.services,
          pricing: data.pricing || defaultContent.pricing,
          testimonials: data.testimonials || defaultContent.testimonials,
          socialLinks: data.socialLinks || defaultContent.socialLinks,
        });
      } else {
        // Initialize with default
        await setDoc(docRef, defaultContent);
        setContent(defaultContent);
      }
    } catch (error) {
      console.error("Error fetching content:", error);
      toast({ title: "Failed to load content", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const docRef = doc(db, "content", "main");
      await updateDoc(docRef, content);
      toast({ title: "Content saved successfully!", description: "Changes are now live on the website." });
    } catch (error) {
      console.error("Error saving content:", error);
      toast({ title: "Failed to save content", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleHeroChange = (field: string, value: string) => {
    setContent((prev: any) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value }
    }));
  };

  const handleServiceChange = (index: number, field: string, value: string) => {
    const newServices = [...content.services];
    newServices[index] = { ...newServices[index], [field]: value };
    setContent({ ...content, services: newServices });
  };

  const handlePricingChange = (index: number, field: string, value: string) => {
    const newPricing = [...content.pricing];
    newPricing[index] = { ...newPricing[index], [field]: value };
    setContent({ ...content, pricing: newPricing });
  };

  const handleTestimonialChange = (index: number, field: string, value: string) => {
    const newTestimonials = [...(content.testimonials || [])];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    setContent({ ...content, testimonials: newTestimonials });
  };

  const handleSocialLinkChange = (index: number, field: string, value: string) => {
    const newSocialLinks = [...(content.socialLinks || [])];
    newSocialLinks[index] = { ...newSocialLinks[index], [field]: value };
    setContent({ ...content, socialLinks: newSocialLinks });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-12">
      <div className="flex justify-between items-center sticky top-0 bg-background/80 backdrop-blur-md pt-2 pb-4 z-10 border-b border-border">
        <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Manage Content</h2>
        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase px-6 py-2 rounded glow-orange hover:brightness-110 transition disabled:opacity-50 flex items-center gap-2"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-card border border-border rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
          <Wand2 className="w-5 h-5 text-primary" />
          <h3 className="font-heading text-lg font-bold uppercase">Hero Section</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Title (Start)</label>
            <input
              type="text"
              value={content.hero?.titleStart || ""}
              onChange={(e) => handleHeroChange('titleStart', e.target.value)}
              className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Title (Highlight)</label>
            <input
              type="text"
              value={content.hero?.titleHighlight || ""}
              onChange={(e) => handleHeroChange('titleHighlight', e.target.value)}
              className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>
        
        <div>
          <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Subtitle</label>
          <textarea
            value={content.hero?.subtitle || ""}
            onChange={(e) => handleHeroChange('subtitle', e.target.value)}
            rows={2}
            className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none resize-none"
          />
        </div>
        
        <div>
          <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">CTA Button Text</label>
          <input
            type="text"
            value={content.hero?.ctaText || ""}
            onChange={(e) => handleHeroChange('ctaText', e.target.value)}
            className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-card border border-border rounded-lg p-6 space-y-6">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2">Services / Features</h3>
        
        {content.services?.map((service: any, index: number) => (
          <div key={index} className="space-y-4 p-4 border border-border rounded bg-secondary/20 relative">
            <span className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded">Service {index + 1}</span>
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2 mt-2">Title</label>
              <input
                type="text"
                value={service.title || ""}
                onChange={(e) => handleServiceChange(index, 'title', e.target.value)}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Description</label>
              <textarea
                value={service.description || ""}
                onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                rows={2}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Pricing Section */}
      <section className="bg-card border border-border rounded-lg p-6 space-y-6">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2">Pricing Packages</h3>
        <p className="text-xs text-muted-foreground">Note: Separate features with commas.</p>
        
        {content.pricing?.map((pkg: any, index: number) => (
          <div key={index} className="space-y-4 p-4 border border-border rounded bg-secondary/20 relative">
            <span className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded">{pkg.name} Package</span>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Name</label>
                <input
                  type="text"
                  value={pkg.name || ""}
                  onChange={(e) => handlePricingChange(index, 'name', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Price</label>
                <input
                  type="text"
                  value={pkg.price || ""}
                  onChange={(e) => handlePricingChange(index, 'price', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Features (Comma-separated)</label>
              <textarea
                value={pkg.features || ""}
                onChange={(e) => handlePricingChange(index, 'features', e.target.value)}
                rows={3}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Testimonials Section */}
      <section className="bg-card border border-border rounded-lg p-6 space-y-6">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2">Testimonials</h3>
        
        {content.testimonials?.map((testimonial: any, index: number) => (
          <div key={index} className="space-y-4 p-4 border border-border rounded bg-secondary/20 relative">
            <span className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded">Review {index + 1}</span>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Name</label>
                <input
                  type="text"
                  value={testimonial.name || ""}
                  onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">School / Title</label>
                <input
                  type="text"
                  value={testimonial.school || ""}
                  onChange={(e) => handleTestimonialChange(index, 'school', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Quote</label>
              <textarea
                value={testimonial.quote || ""}
                onChange={(e) => handleTestimonialChange(index, 'quote', e.target.value)}
                rows={3}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Social Links Section */}
      <section className="bg-card border border-border rounded-lg p-6 space-y-6">
        <h3 className="font-heading text-lg font-bold uppercase border-b border-border pb-2">Footer Social Links</h3>
        
        {content.socialLinks?.map((link: any, index: number) => (
          <div key={index} className="space-y-4 p-4 border border-border rounded bg-secondary/20 relative">
            <span className="absolute -top-3 left-4 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded">{link.platform || `Link ${index + 1}`}</span>
            <div className="mt-2">
              <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">URL</label>
              <input
                type="text"
                value={link.href || ""}
                onChange={(e) => handleSocialLinkChange(index, 'href', e.target.value)}
                className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        ))}
      </section>

    </form>
  );
};

export default AdminContent;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import PayPalCheckoutButton from "./PayPalCheckoutButton";

const packages = [
  {
    name: "Basic",
    price: "$99",
    unit: "/ project",
    popular: false,
    features: [
      "One graphic design or short edit",
      "Standard style template",
      "2–3 day delivery",
      "HD quality (1080p)",
      "One revision",
    ],
  },
  {
    name: "Standard",
    price: "$199",
    unit: "/ project",
    popular: true,
    features: [
      "Custom style & transitions",
      "Team colors & logo integration",
      "1–2 day delivery",
      "HD + 4K quality",
      "Two revisions",
      "Background music included",
    ],
  },
  {
    name: "Premium",
    price: "$349",
    unit: "/ project",
    popular: false,
    features: [
      "Fully customized design package",
      "Priority same-day delivery",
      "Multiple formats (social, print, video)",
      "Unlimited revisions",
      "Background music",
      "Individual player highlights",
    ],
  },
];

const PricingSection = () => {
  const [pricingData, setPricingData] = useState(packages);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "content", "main");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().pricing) {
          const fbPricing = docSnap.data().pricing;
          const formattedPricing = fbPricing.map((pkg: any) => ({
            ...pkg,
            popular: pkg.name === "Standard", // keep Standard as popular by default
            features: typeof pkg.features === 'string' ? pkg.features.split(',').map((f: string) => f.trim()) : pkg.features
          }));
          setPricingData(formattedPricing);
        }
      } catch (error) {
        console.error("Error fetching pricing content:", error);
      }
    };
    fetchContent();
  }, []);

  const paypalOptions = {
    clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "test",
    currency: "USD",
    intent: "capture",
  };

  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4">Simple Pricing</h2>
          <p className="text-muted-foreground">Choose the package that fits your team. No hidden fees.</p>
        </motion.div>

        <PayPalScriptProvider options={paypalOptions}>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingData.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative bg-card border rounded-lg p-7 text-left flex flex-col ${
                  pkg.popular ? "border-primary glow-orange" : "border-border"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-heading text-xs tracking-widest uppercase px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <h3 className="font-heading text-xl font-bold uppercase mb-1">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="font-heading text-4xl font-bold text-foreground">{pkg.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">{pkg.unit}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <PayPalCheckoutButton 
                  amount={pkg.price.replace('$', '')} 
                  packageName={pkg.name} 
                />
              </motion.div>
            ))}
          </div>
        </PayPalScriptProvider>
      </div>
    </section>
  );
};

export default PricingSection;

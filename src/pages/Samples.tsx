import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { Loader2, Video, Image as ImageIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Sample {
  id: string;
  title: string;
  type: "video" | "graphic";
  mediaUrl: string;
  createdAt: number;
}

const Samples = () => {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<"all" | "video" | "graphic">("all");

  useEffect(() => {
    fetchSamples();
  }, []);

  const fetchSamples = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "samples"));
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Sample[];
      // Sort newest first
      setSamples(data.sort((a, b) => b.createdAt - a.createdAt));
    } catch (error) {
      console.error("Error fetching samples:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSamples = samples.filter((sample) => 
    activeFilter === "all" ? true : sample.type === activeFilter
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase mb-4">
              Our <span className="text-primary">Work</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Check out some of our recent game-day graphics and highlight reels.
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-12">
            {["all", "graphic", "video"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as any)}
                className={`px-6 py-2 rounded-full font-heading text-sm tracking-widest uppercase transition-all ${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(255,87,34,0.3)]"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {filter === "all" ? "All Work" : filter === "graphic" ? "Graphics" : "Videos"}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
          ) : filteredSamples.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No samples found for this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSamples.map((sample) => (
                <div key={sample.id} className="group relative rounded-xl overflow-hidden bg-secondary/20 border border-border/50 aspect-[4/5] flex flex-col">
                  <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                    {sample.type === "video" ? (
                      <video 
                        src={sample.mediaUrl} 
                        className="w-full h-full object-cover" 
                        controls
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img 
                        src={sample.mediaUrl} 
                        alt={sample.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                    )}
                    
                    {/* Icon indicator for images */}
                    {sample.type === "graphic" && (
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/90 to-transparent p-6 pt-12">
                    <h3 className="font-heading font-bold text-xl uppercase tracking-wide text-foreground">
                      {sample.title}
                    </h3>
                    <p className="text-primary text-sm tracking-wider uppercase mt-1">
                      {sample.type === "video" ? "Highlight Edit" : "Game Day Graphic"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Samples;

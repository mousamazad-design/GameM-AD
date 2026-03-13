import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Loader2, LogOut, LayoutDashboard, Calendar as CalendarIcon, ShoppingCart, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Tabs
import AdminBookings from "./Tabs/AdminBookings";
import AdminPurchases from "./Tabs/AdminPurchases";
import AdminContent from "./Tabs/AdminContent";
import AdminSamples from "./Tabs/AdminSamples";
import { Image as ImageIcon } from "lucide-react";

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("bookings");

  useEffect(() => {
    // Check local storage for persistent auth
    const authStatus = localStorage.getItem("gamemedo_admin_auth");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Hardcoded password from env for simplicity
    const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD || "gamemedoadmin";

    setTimeout(() => {
      if (password === expectedPassword) {
        setIsAuthenticated(true);
        localStorage.setItem("gamemedo_admin_auth", "true");
        toast({ title: "Welcome back, Admin" });
      } else {
        toast({ title: "Incorrect Password", variant: "destructive" });
      }
      setLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("gamemedo_admin_auth");
    setPassword("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-card border border-border p-8 rounded-lg shadow-xl"
        >
          <div className="flex justify-center mb-6 text-primary">
            <Lock className="w-12 h-12" />
          </div>
          <h1 className="font-heading text-2xl font-bold uppercase text-center mb-6">Admin Panel</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-secondary border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase py-3 rounded glow-orange hover:brightness-110 transition disabled:opacity-50 flex justify-center items-center"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Login"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "bookings":
        return <AdminBookings />;
      case "purchases":
        return <AdminPurchases />;
      case "samples":
        return <AdminSamples />;
      case "content":
        return <AdminContent />;
      default:
        return <AdminBookings />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border shrink-0 flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="font-heading text-xl font-bold uppercase text-primary flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5" /> Admin
          </h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("bookings")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-heading text-sm tracking-wider uppercase",
              activeTab === "bookings" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <CalendarIcon className="w-4 h-4" /> Bookings
          </button>
          
          <button
            onClick={() => setActiveTab("purchases")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-heading text-sm tracking-wider uppercase",
              activeTab === "purchases" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <ShoppingCart className="w-4 h-4" /> Purchases
          </button>
          
          <button
            onClick={() => setActiveTab("samples")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-heading text-sm tracking-wider uppercase",
              activeTab === "samples" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <ImageIcon className="w-4 h-4" /> Samples
          </button>

          <button
            onClick={() => setActiveTab("content")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-heading text-sm tracking-wider uppercase",
              activeTab === "content" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <FileText className="w-4 h-4" /> Content
          </button>
        </nav>

        <div className="p-4 border-t border-border mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-500 hover:bg-red-500/10 rounded-md transition-colors font-heading text-sm tracking-wider uppercase"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-background p-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;

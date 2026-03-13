import { useState, useEffect } from "react";
import { collection, query, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { Loader2, DollarSign, Package, Calendar as CalendarIcon, User } from "lucide-react";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";

interface Purchase {
  id: string;
  packageName: string;
  amount: string;
  buyerName: string;
  createdAt: any;
}

const AdminPurchases = () => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      const q = query(collection(db, "purchases"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Purchase[];
      setPurchases(data);
    } catch (error) {
      console.error("Error fetching purchases:", error);
      toast({ title: "Failed to load purchases", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const totalRevenue = purchases.reduce((acc, curr) => acc + parseFloat(curr.amount || "0"), 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Purchases</h2>
        <div className="flex gap-4">
          <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
            <Package className="w-4 h-4" /> {purchases.length} Sales
          </span>
          <span className="bg-green-500/20 text-green-500 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
            <DollarSign className="w-4 h-4" /> Revenue: ${totalRevenue.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-muted-foreground border-b border-border">
                <th className="p-4 font-heading text-xs tracking-wider uppercase">Buyer</th>
                <th className="p-4 font-heading text-xs tracking-wider uppercase">Package / Amount</th>
                <th className="p-4 font-heading text-xs tracking-wider uppercase">Date</th>
              </tr>
            </thead>
            <tbody>
              {purchases.length === 0 ? (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-muted-foreground">
                    No purchases found yet.
                  </td>
                </tr>
              ) : (
                purchases.map((purchase) => (
                  <tr key={purchase.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-foreground flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" /> {purchase.buyerName || "Unknown Buyer"}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-foreground font-medium">
                        <Package className="w-4 h-4 text-primary" />
                        {purchase.packageName}
                      </div>
                      <div className="text-sm font-bold text-green-500 mt-1 ml-6">
                        ${purchase.amount}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground flex items-center gap-2 mt-2">
                      <CalendarIcon className="w-4 h-4" />
                      {purchase.createdAt ? format(purchase.createdAt.toDate(), "PPP 'at' p") : "N/A"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPurchases;

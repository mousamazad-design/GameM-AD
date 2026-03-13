import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarIcon, Clock, Phone, User, Mail, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/hooks/use-toast";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM",
];

const BookingSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [fetchingSlots, setFetchingSlots] = useState(false);

  useEffect(() => {
    if (!date) {
      setBookedTimes([]);
      return;
    }

    const fetchBookings = async () => {
      setFetchingSlots(true);
      try {
        const formattedDate = format(date, "yyyy-MM-dd");
        const q = query(
          collection(db, "bookings"),
          where("preferred_date", "==", formattedDate)
        );
        const querySnapshot = await getDocs(q);
        const times = querySnapshot.docs.map(doc => doc.data().preferred_time as string);
        setBookedTimes(times);
        
        if (times.includes(time)) {
          setTime("");
        }
      } catch (error) {
        console.error("Error fetching available slots:", error);
      } finally {
        setFetchingSlots(false);
      }
    };

    fetchBookings();
  }, [date, time]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !whatsapp || !date || !time) {
      toast({ title: "Please fill all fields", description: "All fields are required to book a call.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "bookings"), {
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        preferred_date: format(date, "yyyy-MM-dd"),
        preferred_time: time,
        createdAt: new Date(),
      });
      toast({
        title: "🎉 Call Booked!",
        description: `We'll reach out on ${format(date, "PPP")} at ${time}. Check your WhatsApp!`,
      });
      setName(""); setEmail(""); setWhatsapp(""); setDate(undefined); setTime("");
    } catch (err) {
      console.error("Booking error:", err);
      toast({ title: "Booking failed", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="section-padding bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-heading text-sm tracking-[0.3em] uppercase text-primary mb-3">Book A Call</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-4">
            Let's <span className="text-gradient">Talk Strategy</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Schedule a free discovery call. We'll discuss your team's goals, branding needs, and how GameMedo can elevate your presence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-5 gap-8"
        >
          {/* Left info panel */}
          <div className="md:col-span-2 flex flex-col justify-center gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-heading text-lg font-bold uppercase mb-2">What To Expect</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>15-minute free consultation call</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Review your team's current branding</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>Custom recommendations & pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">✓</span>
                  <span>No commitment required</span>
                </li>
              </ul>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm italic">
                "GameMedo completely transformed our game day graphics. The booking process was seamless and the results were elite."
              </p>
              <p className="font-heading text-xs tracking-widest uppercase text-primary mt-3">— Coach Williams, Lincoln HS</p>
            </div>
          </div>

          {/* Booking form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8 space-y-5">
              {/* Name */}
              <div>
                <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-secondary border border-border rounded pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-secondary border border-border rounded pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* WhatsApp */}
              <div>
                <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                  WhatsApp Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full bg-secondary border border-border rounded pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Date & Time row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date Picker */}
                <div>
                  <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                    Preferred Date
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "w-full flex items-center gap-2 bg-secondary border border-border rounded px-4 py-3 text-left transition-colors focus:outline-none focus:border-primary",
                          !date && "text-muted-foreground/50"
                        )}
                      >
                        <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-card border-border" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(d) => d < new Date() || d.getDay() === 0}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Picker */}
                <div>
                  <label className="font-heading text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                    Preferred Time
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "w-full flex items-center gap-2 bg-secondary border border-border rounded px-4 py-3 text-left transition-colors focus:outline-none focus:border-primary",
                          !time && "text-muted-foreground/50"
                        )}
                      >
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        {time || "Select time"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-48 p-2 bg-card border-border max-h-60 overflow-y-auto" align="start">
                      <div className="space-y-1 relative">
                        {fetchingSlots && (
                          <div className="absolute inset-0 bg-card/50 flex items-center justify-center z-10 backdrop-blur-sm rounded">
                            <Loader2 className="w-5 h-5 animate-spin text-primary" />
                          </div>
                        )}
                        {!date && (
                          <p className="text-xs text-muted-foreground text-center p-4">Please select a date first</p>
                        )}
                        {date && timeSlots.map((slot) => {
                          const isBooked = bookedTimes.includes(slot);
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => setTime(slot)}
                              className={cn(
                                "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                                isBooked
                                  ? "opacity-50 cursor-not-allowed bg-secondary/50 text-muted-foreground line-through"
                                  : time === slot
                                  ? "bg-primary text-primary-foreground"
                                  : "hover:bg-secondary text-foreground"
                              )}
                            >
                              {slot} {isBooked && "- Booked"}
                            </button>
                          );
                        })}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground font-heading text-sm tracking-widest uppercase py-4 rounded glow-orange hover:brightness-110 transition mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Booking...</> : "Book My Free Call →"}
              </button>

              <p className="text-center text-muted-foreground text-xs">
                We'll confirm your booking via WhatsApp within 2 hours.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;

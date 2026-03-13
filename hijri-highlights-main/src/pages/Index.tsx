import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { hijriMonths, HijriMonth } from "@/data/hijriCalendar";
import MonthGrid from "@/components/MonthGrid";
import MonthView from "@/components/MonthView";
import { Moon } from "lucide-react";

const CalendarPage = () => {
  const [selectedMonth, setSelectedMonth] = useState<HijriMonth | null>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const monthId = searchParams.get("month");
    if (monthId) {
      const month = hijriMonths.find((m) => m.id === parseInt(monthId));
      if (month) setSelectedMonth(month);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-background geometric-pattern">
      <div className="container max-w-6xl mx-auto px-4 py-10 md:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Moon className="w-6 h-6 text-accent fill-accent/30" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight">
              Hijri Calendar
            </h2>
            <Moon className="w-6 h-6 text-accent fill-accent/30 scale-x-[-1]" />
          </div>
          <p className="text-muted-foreground font-body text-sm md:text-base max-w-lg mx-auto">
            Select a month to explore its holy days, Quran & Hadith references
          </p>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {selectedMonth ? (
            <MonthView
              key={selectedMonth.id}
              month={selectedMonth}
              onBack={() => setSelectedMonth(null)}
            />
          ) : (
            <motion.div
              key="grid"
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <MonthGrid months={hijriMonths} onSelectMonth={setSelectedMonth} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CalendarPage;



// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HijriMonth, HolyDay } from "@/data/hijriCalendar";
// import {
//   ArrowLeft,
//   Star,
//   Moon,
//   Sun,
//   Heart,
//   BookOpen,
//   ScrollText,
// } from "lucide-react";
// import DayDetail from "./DayDetail";

// interface MonthViewProps {
//   month: HijriMonth;
//   onBack: () => void;
// }

// const typeConfig: Record<
//   HolyDay["type"],
//   { icon: React.ComponentType<{ className?: string }>; className: string }
// > = {
//   major: {
//     icon: Star,
//     className: "bg-accent/15 border-accent/40 text-accent",
//   },
//   fasting: {
//     icon: Moon,
//     className: "bg-primary/15 border-primary/40 text-primary",
//   },
//   celebration: {
//     icon: Sun,
//     className: "bg-accent/15 border-accent/40 text-accent",
//   },
//   mourning: {
//     icon: Heart,
//     className: "bg-muted border-muted-foreground/30 text-muted-foreground",
//   },
// };

// const MonthView = ({ month, onBack }: MonthViewProps) => {
//   const [selectedDay, setSelectedDay] = useState<HolyDay | null>(null);

//   const holyDayMap = new Map<number, HolyDay>();
//   month.holyDays.forEach((hd) => holyDayMap.set(hd.day, hd));

//   const days = Array.from({ length: month.days }, (_, i) => i + 1);

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 30 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: -30 }}
//       transition={{ duration: 0.35 }}
//     >
//       {/* Header */}
//       <button
//         onClick={onBack}
//         className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
//       >
//         <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
//         <span className="text-sm font-body">Back to months</span>
//       </button>

//       <div className="mb-8 flex items-end gap-4">
//         <div>
//           <p className="text-sm font-body tracking-widest uppercase text-muted-foreground">
//             Month {month.id}
//           </p>

//           <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
//             {month.name}
//           </h2>
//         </div>

//         <p className="text-4xl md:text-5xl font-display text-primary/50 leading-none pb-1">
//           {month.arabic}
//         </p>
//       </div>

//       {/* Days Grid */}
//       <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-10 gap-2 md:gap-3">
//         {days.map((day, index) => {
//           const holy = holyDayMap.get(day);
//           const config = holy ? typeConfig[holy.type] : undefined;
//           const Icon = config?.icon;

//           return (
//             <motion.div
//               key={day}
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: index * 0.015, duration: 0.3 }}
//               onClick={() => holy && setSelectedDay(holy)}
//               className={`relative rounded-lg border p-3 min-h-[70px] flex flex-col transition-all ${
//                 holy && config
//                   ? `${config.className} holy-glow cursor-pointer hover:scale-105`
//                   : "border-border bg-card/50 hover:bg-card"
//               }`}
//             >
//               <div className="flex items-start justify-between">
//                 <span className="text-lg font-body font-semibold">
//                   {day}
//                 </span>

//                 {Icon && (
//                   <Icon className="w-3.5 h-3.5 mt-0.5 fill-current opacity-70" />
//                 )}
//               </div>

//               {holy && (
//                 <>
//                   <p className="mt-auto text-[10px] md:text-xs font-body font-medium leading-tight line-clamp-2">
//                     {holy.title}
//                   </p>

//                   <p
//                     className="text-[9px] md:text-[10px] font-display opacity-70 leading-tight mt-0.5"
//                     dir="rtl"
//                   >
//                     {holy.titleUrdu}
//                   </p>
//                 </>
//               )}
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Holy Days Legend */}
//       {month.holyDays.length > 0 && (
//         <div className="mt-10">
//           <h3 className="text-lg font-display font-bold text-foreground mb-4">
//             Holy Days in {month.name}
//           </h3>

//           <div className="space-y-3">
//             {month.holyDays.map((hd) => {
//               const config = typeConfig[hd.type];
//               const Icon = config.icon;

//               return (
//                 <motion.div
//                   key={`${hd.day}-${hd.title}`}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   onClick={() => setSelectedDay(hd)}
//                   className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer hover:scale-[1.01] transition-transform ${config.className}`}
//                 >
//                   <div className="flex items-center justify-center w-10 h-10 rounded-md bg-background/20 shrink-0">
//                     <span className="text-sm font-body font-bold">
//                       {hd.day}
//                     </span>
//                   </div>

//                   <div>
//                     <div className="flex items-center gap-2">
//                       <Icon className="w-4 h-4 fill-current opacity-70" />
//                       <span className="font-body font-semibold text-sm">
//                         {hd.title}
//                       </span>
//                     </div>

//                     <p
//                       className="text-sm font-display opacity-70 mt-0.5"
//                       dir="rtl"
//                     >
//                       {hd.titleUrdu}
//                     </p>

//                     {hd.description && (
//                       <p className="text-xs mt-1 opacity-80 font-body">
//                         {hd.description}
//                       </p>
//                     )}
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       {/* Month References */}
//       {month.monthReferences?.length > 0 && (
//         <div className="mt-10">
//           <h3 className="text-lg font-display font-bold text-foreground mb-4">
//             About {month.name}
//           </h3>

//           <div className="space-y-3">
//             {month.monthReferences.map((ref, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.1 }}
//                 className={`rounded-lg border p-4 ${
//                   ref.source === "quran"
//                     ? "bg-primary/10 border-primary/30"
//                     : "bg-accent/10 border-accent/30"
//                 }`}
//               >
//                 <div className="flex items-center gap-2 mb-2">
//                   {ref.source === "quran" ? (
//                     <BookOpen className="w-4 h-4 text-primary" />
//                   ) : (
//                     <ScrollText className="w-4 h-4 text-accent" />
//                   )}

//                   <span className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground">
//                     {ref.source === "quran" ? "Quran" : "Hadith"}
//                   </span>
//                 </div>

//                 <p className="text-sm font-body text-foreground/90 leading-relaxed italic">
//                   "{ref.text}"
//                 </p>

//                 <p className="text-xs font-body text-muted-foreground mt-2 font-medium">
//                   — {ref.citation}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Day Detail Modal */}
//       <AnimatePresence>
//         {selectedDay && (
//           <DayDetail
//             holyDay={selectedDay}
//             monthName={month.name}
//             onClose={() => setSelectedDay(null)}
//           />
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// };

// export default MonthView;


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HijriMonth, HolyDay } from "@/data/hijriCalendar";
// import {
//   ArrowLeft,
//   Star,
//   Moon,
//   Sun,
//   Heart,
//   BookOpen,
//   ScrollText,
// } from "lucide-react";
// import DayDetail from "./DayDetail";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HijriMonth, HolyDay } from "@/data/hijriCalendar";
import {
  ArrowLeft,
  Star,
  Moon,
  Sun,
  Heart,
  BookOpen,
  ScrollText,
} from "lucide-react";
import DayDetail from "./DayDetail";

interface MonthViewProps {
  month: HijriMonth;
  onBack: () => void;
}

const typeConfig: Record<
  HolyDay["type"],
  { icon: React.ComponentType<{ className?: string }>; className: string }
> = {
  major: {
    icon: Star,
    className: "bg-accent/15 border-accent/40 text-accent",
  },
  fasting: {
    icon: Moon,
    className: "bg-primary/15 border-primary/40 text-primary",
  },
  celebration: {
    icon: Sun,
    className: "bg-accent/15 border-accent/40 text-accent",
  },
  mourning: {
    icon: Heart,
    className: "bg-muted border-muted-foreground/30 text-muted-foreground",
  },
};

/* helper to generate solar date */
const getGregorianDate = (
  hijriYear: number,
  hijriMonth: number,
  hijriDay: number
) => {
  const today = new Date();

  const hijriFormatter = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
    day: "numeric",
  });

  const todayHijriDay = Number(
    hijriFormatter.formatToParts(today).find((p) => p.type === "day")?.value
  );

  const diff = hijriDay - todayHijriDay;

  const gDate = new Date();
  gDate.setDate(today.getDate() + diff);

  return gDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
};

const MonthView = ({ month, onBack }: MonthViewProps) => {
  const [selectedDay, setSelectedDay] = useState<HolyDay | null>(null);

  const hijriYear = 1447;

  const holyDayMap = new Map<number, HolyDay>();
  month.holyDays.forEach((hd) => holyDayMap.set(hd.day, hd));

  const days = Array.from({ length: month.days }, (_, i) => i + 1);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-body">Back to months</span>
      </button>

      <div className="mb-8 flex items-end gap-4">
        <div>
          <p className="text-sm font-body tracking-widest uppercase text-muted-foreground">
            Month {month.id}
          </p>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            {month.name}
          </h2>
        </div>

        <p className="text-4xl md:text-5xl font-display text-primary/50 leading-none pb-1">
          {month.arabic}
        </p>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-10 gap-2 md:gap-3">
        {days.map((day, index) => {
          const holy = holyDayMap.get(day);
          const config = holy ? typeConfig[holy.type] : undefined;
          const Icon = config?.icon;

          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.015, duration: 0.3 }}
              onClick={() => holy && setSelectedDay(holy)}
              className={`relative rounded-lg border p-3 min-h-[70px] flex flex-col transition-all ${
                holy && config
                  ? `${config.className} holy-glow cursor-pointer hover:scale-105`
                  : "border-border bg-card/50 hover:bg-card"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex flex-col leading-tight">
                  <span className="text-lg font-body font-semibold">
                    {day}
                  </span>

                  <span className="text-[10px] text-muted-foreground font-normal">
                    {getGregorianDate(hijriYear, month.id, day)}
                  </span>
                </div>

                {Icon && (
                  <Icon className="w-3.5 h-3.5 mt-0.5 fill-current opacity-70" />
                )}
              </div>

              {holy && (
                <>
                  <p className="mt-auto text-[10px] md:text-xs font-body font-medium leading-tight line-clamp-2">
                    {holy.title}
                  </p>

                  <p
                    className="text-[9px] md:text-[10px] font-display opacity-70 leading-tight mt-0.5"
                    dir="rtl"
                  >
                    {holy.titleUrdu}
                  </p>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Holy Days Legend */}
      {month.holyDays.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-display font-bold text-foreground mb-4">
            Holy Days in {month.name}
          </h3>

          <div className="space-y-3">
            {month.holyDays.map((hd) => {
              const config = typeConfig[hd.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={`${hd.day}-${hd.title}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedDay(hd)}
                  className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer hover:scale-[1.01] transition-transform ${config.className}`}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-background/20 shrink-0">
                    <span className="text-sm font-body font-bold">
                      {hd.day}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 fill-current opacity-70" />
                      <span className="font-body font-semibold text-sm">
                        {hd.title}
                      </span>
                    </div>

                    <p
                      className="text-sm font-display opacity-70 mt-0.5"
                      dir="rtl"
                    >
                      {hd.titleUrdu}
                    </p>

                    {hd.description && (
                      <p className="text-xs mt-1 opacity-80 font-body">
                        {hd.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Month References */}
      {month.monthReferences?.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-display font-bold text-foreground mb-4">
            About {month.name}
          </h3>

          <div className="space-y-3">
            {month.monthReferences.map((ref, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-lg border p-4 ${
                  ref.source === "quran"
                    ? "bg-primary/10 border-primary/30"
                    : "bg-accent/10 border-accent/30"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {ref.source === "quran" ? (
                    <BookOpen className="w-4 h-4 text-primary" />
                  ) : (
                    <ScrollText className="w-4 h-4 text-accent" />
                  )}

                  <span className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground">
                    {ref.source === "quran" ? "Quran" : "Hadith"}
                  </span>
                </div>

                <p className="text-sm font-body text-foreground/90 leading-relaxed italic">
                  "{ref.text}"
                </p>

                <p className="text-xs font-body text-muted-foreground mt-2 font-medium">
                  — {ref.citation}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Day Detail Modal */}
      <AnimatePresence>
        {selectedDay && (
          <DayDetail
            holyDay={selectedDay}
            monthName={month.name}
            onClose={() => setSelectedDay(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MonthView;
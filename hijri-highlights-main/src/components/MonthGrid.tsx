// import { motion } from "framer-motion";
// import { HijriMonth } from "@/data/hijriCalendar";
// import { Star } from "lucide-react";

// interface MonthGridProps {
//   months: HijriMonth[];
//   onSelectMonth: (month: HijriMonth) => void;
// }

// const MonthGrid = ({ months, onSelectMonth }: MonthGridProps) => {
//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
//       {months.map((month, index) => (
//         <motion.button
//           key={month.id}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: index * 0.05, duration: 0.4 }}
//           onClick={() => onSelectMonth(month)}
//           className="month-card-hover group relative overflow-hidden rounded-lg border border-border bg-card p-5 md:p-6 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
//         >
//           {/* Subtle corner decoration */}
//           <div className="absolute top-0 right-0 w-12 h-12 opacity-10 group-hover:opacity-20 transition-opacity">
//             <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-primary rounded-bl-full" />
//           </div>

//           <span className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground">
//             Month {month.id}
//           </span>
//           <h3 className="mt-2 text-lg md:text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
//             {month.name}
//           </h3>
//           <p className="mt-1 text-2xl font-display text-primary/70">{month.arabic}</p>
//           <div className="mt-3 flex items-center justify-between">
//             <span className="text-sm text-muted-foreground">{month.days} days</span>
//             {month.holyDays.length > 0 && (
//               <span className="flex items-center gap-1 text-xs text-accent">
//                 <Star className="w-3 h-3 fill-accent" />
//                 {month.holyDays.length} holy
//               </span>
//             )}
//           </div>
//         </motion.button>
//       ))}
//     </div>
//   );
// };

// export default MonthGrid;



//-------------------
// import { motion } from "framer-motion";
// import { HijriMonth } from "@/data/hijriCalendar";
// import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { HijriMonth } from "@/data/hijriCalendar";
import { Star } from "lucide-react";
interface MonthGridProps {
  months: HijriMonth[];
  onSelectMonth: (month: HijriMonth) => void;
}

const MonthGrid = ({ months, onSelectMonth }: MonthGridProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {months.map((month, index) => {
        // Filter out holy days in Sha'ban
        const filteredHolyDays = month.holyDays.filter(
          (hd) => month.name !== "Sha'ban"
        );

        return (
          <motion.button
            key={month.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            onClick={() => onSelectMonth(month)}
            className="month-card-hover group relative overflow-hidden rounded-lg border border-border bg-card p-5 md:p-6 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {/* Subtle corner decoration */}
            <div className="absolute top-0 right-0 w-12 h-12 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-primary rounded-bl-full" />
            </div>

            <span className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground">
              Month {month.id}
            </span>
            <h3 className="mt-2 text-lg md:text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
              {month.name}
            </h3>
            <p className="mt-1 text-2xl font-display text-primary/70">{month.arabic}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{month.days} days</span>
              {filteredHolyDays.length > 0 && (
                <span className="flex items-center gap-1 text-xs text-accent">
                  <Star className="w-3 h-3 fill-accent" />
                  {filteredHolyDays.length} holy
                </span>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};

export default MonthGrid;

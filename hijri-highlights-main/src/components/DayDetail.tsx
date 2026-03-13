// import { motion } from "framer-motion";
// import { HolyDay } from "@/data/hijriCalendar";
// import { X, BookOpen, ScrollText } from "lucide-react";

// interface DayDetailProps {
//   holyDay: HolyDay;
//   monthName: string;
//   onClose: () => void;
// }

// const DayDetail = ({ holyDay, monthName, onClose }: DayDetailProps) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.9, y: 20 }}
//         transition={{ duration: 0.3 }}
//         onClick={(e) => e.stopPropagation()}
//         className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-2xl"
//       >
//         {/* Close button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
//         >
//           <X className="w-5 h-5" />
//         </button>

//         {/* Header */}
//         <div className="mb-6">
//           <p className="text-xs font-body tracking-widest uppercase text-muted-foreground">
//             {holyDay.day} {monthName}
//           </p>
//           <h2 className="text-2xl font-display font-bold text-foreground mt-1">
//             {holyDay.title}
//           </h2>
//           <p className="text-xl font-display text-primary/70 mt-1 dir-rtl" dir="rtl">
//             {holyDay.titleUrdu}
//           </p>
//           {holyDay.description && (
//             <p className="text-sm text-muted-foreground font-body mt-2">
//               {holyDay.description}
//             </p>
//           )}
//         </div>

//         {/* References */}
//         {holyDay.references.length > 0 ? (
//           <div className="space-y-4">
//             <h3 className="text-sm font-body font-semibold tracking-widest uppercase text-muted-foreground">
//               References
//             </h3>
//             {holyDay.references.map((ref, i) => (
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
//         ) : (
//           <p className="text-sm text-muted-foreground font-body italic">
//             No specific references available for this day.
//           </p>
//         )}
//       </motion.div>
//     </motion.div>
//   );
// };

// export default DayDetail;
import { motion } from "framer-motion";
import { HolyDay } from "@/data/hijriCalendar";
import { X, BookOpen, ScrollText } from "lucide-react";

interface DayDetailProps {
  holyDay: HolyDay;
  monthName: string;
  onClose: () => void;
}

const DayDetail = ({ holyDay, monthName, onClose }: DayDetailProps) => {
  const references = holyDay.references ?? [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-body tracking-widest uppercase text-muted-foreground">
            {holyDay.day} {monthName}
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground mt-1">
            {holyDay.title}
          </h2>

          <p
            className="text-xl font-display text-primary/70 mt-1 dir-rtl"
            dir="rtl"
          >
            {holyDay.titleUrdu}
          </p>

          {holyDay.description && (
            <p className="text-sm text-muted-foreground font-body mt-2">
              {holyDay.description}
            </p>
          )}
        </div>

        {/* References */}
        {references.length > 0 ? (
          <div className="space-y-4">
            <h3 className="text-sm font-body font-semibold tracking-widest uppercase text-muted-foreground">
              References
            </h3>

            {references.map((ref, i) => (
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
        ) : (
          <p className="text-sm text-muted-foreground font-body italic">
            No specific references available for this day.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default DayDetail;
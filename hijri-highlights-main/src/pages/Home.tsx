// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { hijriMonths } from "@/data/hijriCalendar";
// import { useAuth } from "@/contexts/AuthContext";
// import {
//   Moon,
//   Star,
//   BookOpen,
//   ArrowRight,
//   CalendarDays,
//   ScrollText,
//   Sparkles,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";

// // Collect all holy days across months for "upcoming" display
// const allHolyDays = hijriMonths.flatMap((m) =>
//   m.holyDays.map((hd) => ({ ...hd, monthName: m.name, monthId: m.id }))
// );

// // Filter out Shab-e-Barat and then get featured days
// const featuredDays = allHolyDays
//   .filter((d) => 
//     (d.type === "major" || d.type === "fasting") && 
//     !d.title.includes("Shab-e-Barat") && 
//     !d.titleUrdu.includes("شب برات")
//   )
//   .slice(0, 6);

// const features = [
//   {
//     icon: CalendarDays,
//     title: "12 Hijri Months",
//     description: "Browse every month with holy days highlighted and color-coded by type.",
//   },
//   {
//     icon: BookOpen,
//     title: "Quran & Hadith",
//     description: "Each blessed day comes with authentic references from the Quran and Sunnah.",
//   },
//   {
//     icon: Star,
//     title: "Month Insights",
//     description: "Discover the spiritual significance of each month with dedicated references.",
//   },
// ];

// const typeColors: Record<string, string> = {
//   major: "border-accent/40 bg-accent/10 text-accent",
//   fasting: "border-primary/40 bg-primary/10 text-primary",
//   celebration: "border-accent/40 bg-accent/10 text-accent",
//   mourning: "border-muted-foreground/30 bg-muted text-muted-foreground",
// };

// const Home = () => {
//   const { user } = useAuth();

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         {/* Decorative elements */}
//         <div className="absolute inset-0 geometric-pattern" />
//         <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

//         <div className="container max-w-6xl mx-auto px-4 py-20 md:py-32 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="text-center max-w-3xl mx-auto"
//           >
//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2 }}
//               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-body font-medium mb-8"
//             >
//               <Sparkles className="w-3.5 h-3.5" />
//               Your guide to blessed days
//             </motion.div>

//             {/* Heading + Logo */}
//             <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
//               {/* Logo */}
//               <motion.img
//                 src="/logo.png"
//                 alt="Barakah Calendar Logo"
//                 className="w-36 h-36 object-contain"
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.8 }}
//                 whileHover={{ scale: 1.05 }}
//               />

//               {/* Heading Text */}
//               <h1 className="text-4xl md:text-7xl font-display font-bold text-foreground tracking-tight leading-[1.1] max-w-xl text-center md:text-left">
//                 Track Every{" "}
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
//                   Blessed Day
//                 </span>{" "}
//                 in Islam
//               </h1>
//             </div>

//             <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-10 max-w-2xl mx-auto">
//               Explore the complete Hijri calendar with authentic Quran & Hadith references
//               for every holy day. Never miss a moment of{" "}
//               <span className="text-accent font-medium">barakah</span>.
//             </p>

//             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//               <Link to="/calendar">
//                 <Button size="lg" className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
//                   <CalendarDays className="w-5 h-5" />
//                   Explore Calendar
//                   <ArrowRight className="w-4 h-4" />
//                 </Button>
//               </Link>
//             </div>
//           </motion.div>

//           {/* Floating decorative moons */}
//           <motion.div
//             animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute top-32 left-10 md:left-20 hidden md:block"
//           >
//             <Moon className="w-10 h-10 text-primary/20 fill-primary/5" />
//           </motion.div>
//           <motion.div
//             animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//             className="absolute bottom-32 right-10 md:right-20 hidden md:block"
//           >
//             <Moon className="w-14 h-14 text-accent/20 fill-accent/5 scale-x-[-1]" />
//           </motion.div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 border-t border-border/50">
//         <div className="container max-w-6xl mx-auto px-4">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-14"
//           >
//             <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
//               Everything You Need
//             </h2>
//             <p className="text-muted-foreground font-body max-w-md mx-auto">
//               A comprehensive Islamic calendar designed with care and authenticity
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
//             {features.map((feature, i) => {
//               const Icon = feature.icon;
//               return (
//                 <motion.div
//                   key={feature.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                   className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
//                     <Icon className="w-6 h-6 text-primary" />
//                   </div>
//                   <h3 className="text-lg font-display font-bold text-foreground mb-2">
//                     {feature.title}
//                   </h3>
//                   <p className="text-sm text-muted-foreground font-body leading-relaxed">
//                     {feature.description}
//                   </p>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Featured Holy Days */}
//       <section className="py-20 border-t border-border/50 relative">
//         <div className="absolute inset-0 geometric-pattern opacity-50" />
//         <div className="container max-w-6xl mx-auto px-4 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-14"
//           >
//             <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
//               Key Blessed Days
//             </h2>
//             <p className="text-muted-foreground font-body max-w-md mx-auto">
//               Important days to observe throughout the Hijri year
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//             {featuredDays.map((day, i) => (
//               <motion.div
//                 key={`${day.monthId}-${day.day}-${day.title}`}
//                 initial={{ opacity: 0, y: 15 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//               >
//                 <Link
//                   to={`/calendar?month=${day.monthId}`}
//                   className={`block rounded-xl border p-5 transition-all hover:scale-[1.02] hover:shadow-lg ${typeColors[day.type]}`}
//                 >
//                   <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-2">
//                       <div className="w-9 h-9 rounded-lg bg-background/30 flex items-center justify-center">
//                         <span className="text-sm font-body font-bold">{day.day}</span>
//                       </div>
//                       <span className="text-xs font-body tracking-wider uppercase opacity-70">
//                         {day.monthName}
//                       </span>
//                     </div>
//                     {day.references.length > 0 && (
//                       <div className="flex items-center gap-1 opacity-60">
//                         {day.references.some((r) => r.source === "quran") && (
//                           <BookOpen className="w-3.5 h-3.5" />
//                         )}
//                         {day.references.some((r) => r.source === "hadith") && (
//                           <ScrollText className="w-3.5 h-3.5" />
//                         )}
//                       </div>
//                     )}
//                   </div>
//                   <h3 className="font-display font-bold text-foreground mb-0.5">
//                     {day.title}
//                   </h3>
//                   <p className="font-display text-sm opacity-70" dir="rtl">
//                     {day.titleUrdu}
//                   </p>
//                   {day.description && (
//                     <p className="text-xs mt-2 opacity-70 font-body line-clamp-2">
//                       {day.description}
//                     </p>
//                   )}
//                 </Link>
//               </motion.div>
//             ))}
//           </div>

//           <div className="text-center mt-10">
//             <Link to="/calendar">
//               <Button variant="outline" size="lg" className="gap-2 rounded-xl">
//                 View Full Calendar
//                 <ArrowRight className="w-4 h-4" />
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-border/50 py-8">
//         <div className="container max-w-6xl mx-auto px-4 text-center">
//           <div className="flex items-center justify-center gap-2 mb-2">
//             <Moon className="w-4 h-4 text-accent fill-accent/30" />
//             <span className="font-display font-bold text-sm text-foreground">Barakah Calendar</span>
//           </div>
//           <p className="text-xs text-muted-foreground font-body">
//             Track Blessed Days in Islam — Quran & Hadith references
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;


//real home ends here

// import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import { hijriMonths } from "@/data/hijriCalendar";
// import { useAuth } from "@/contexts/AuthContext";
// import {
//   Moon,
//   Star,
//   BookOpen,
//   ArrowRight,
//   CalendarDays,
//   ScrollText,
//   Sparkles,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";

// // Collect all holy days across months for "upcoming" display
// const allHolyDays = hijriMonths.flatMap((m) =>
//   m.holyDays.map((hd) => ({ ...hd, monthName: m.name, monthId: m.id }))
// );

// // Filter out Shab-e-Barat and then get featured days
// const featuredDays = allHolyDays
//   .filter(
//     (d) =>
//       (d.type === "major" || d.type === "fasting") &&
//       !d.title.includes("Shab-e-Barat") &&
//       !d.titleUrdu.includes("شب برات")
//   )
//   .slice(0, 6);

// const features = [
//   {
//     icon: CalendarDays,
//     title: "12 Hijri Months",
//     description:
//       "Browse every month with holy days highlighted and color-coded by type.",
//   },
//   {
//     icon: BookOpen,
//     title: "Quran & Hadith",
//     description:
//       "Each blessed day comes with authentic references from the Quran and Sunnah.",
//   },
//   {
//     icon: Star,
//     title: "Month Insights",
//     description:
//       "Discover the spiritual significance of each month with dedicated references.",
//   },
// ];

// const typeColors: Record<string, string> = {
//   major: "border-accent/40 bg-accent/10 text-accent",
//   fasting: "border-primary/40 bg-primary/10 text-primary",
//   celebration: "border-accent/40 bg-accent/10 text-accent",
//   mourning: "border-muted-foreground/30 bg-muted text-muted-foreground",
// };

// const Home = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   // Protect calendar access
//   const handleCalendarAccess = () => {
//     if (!user) {
//       navigate("/auth");
//     } else {
//       navigate("/calendar");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         {/* Decorative elements */}
//         <div className="absolute inset-0 geometric-pattern" />
//         <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

//         <div className="container max-w-6xl mx-auto px-4 py-20 md:py-32 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="text-center max-w-3xl mx-auto"
//           >
//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2 }}
//               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-body font-medium mb-8"
//             >
//               <Sparkles className="w-3.5 h-3.5" />
//               Your guide to blessed days
//             </motion.div>

//             {/* Heading + Logo */}
//             <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
//               {/* Logo */}
//               <motion.img
//                 src="/logo.png"
//                 alt="Barakah Calendar Logo"
//                 className="w-36 h-36 object-contain"
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.8 }}
//                 whileHover={{ scale: 1.05 }}
//               />

//               {/* Heading */}
//               <h1 className="text-4xl md:text-7xl font-display font-bold text-foreground tracking-tight leading-[1.1] max-w-xl text-center md:text-left">
//                 Track Every{" "}
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
//                   Blessed Day
//                 </span>{" "}
//                 in Islam
//               </h1>
//             </div>

//             <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-10 max-w-2xl mx-auto">
//               Explore the complete Hijri calendar with authentic Quran & Hadith
//               references for every holy day. Never miss a moment of{" "}
//               <span className="text-accent font-medium">barakah</span>.
//             </p>

//             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//               <Button
//                 onClick={handleCalendarAccess}
//                 size="lg"
//                 className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
//               >
//                 <CalendarDays className="w-5 h-5" />
//                 Explore Calendar
//                 <ArrowRight className="w-4 h-4" />
//               </Button>
//             </div>
//           </motion.div>

//           {/* Floating moons */}
//           <motion.div
//             animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute top-32 left-10 md:left-20 hidden md:block"
//           >
//             <Moon className="w-10 h-10 text-primary/20 fill-primary/5" />
//           </motion.div>

//           <motion.div
//             animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 1,
//             }}
//             className="absolute bottom-32 right-10 md:right-20 hidden md:block"
//           >
//             <Moon className="w-14 h-14 text-accent/20 fill-accent/5 scale-x-[-1]" />
//           </motion.div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 border-t border-border/50">
//         <div className="container max-w-6xl mx-auto px-4">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-14"
//           >
//             <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
//               Everything You Need
//             </h2>
//             <p className="text-muted-foreground font-body max-w-md mx-auto">
//               A comprehensive Islamic calendar designed with care and authenticity
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
//             {features.map((feature, i) => {
//               const Icon = feature.icon;
//               return (
//                 <motion.div
//                   key={feature.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                   className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
//                     <Icon className="w-6 h-6 text-primary" />
//                   </div>

//                   <h3 className="text-lg font-display font-bold text-foreground mb-2">
//                     {feature.title}
//                   </h3>

//                   <p className="text-sm text-muted-foreground font-body leading-relaxed">
//                     {feature.description}
//                   </p>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-border/50 py-8">
//         <div className="container max-w-6xl mx-auto px-4 text-center">
//           <div className="flex items-center justify-center gap-2 mb-2">
//             <Moon className="w-4 h-4 text-accent fill-accent/30" />
//             <span className="font-display font-bold text-sm text-foreground">
//               Barakah Calendar
//             </span>
//           </div>

//           <p className="text-xs text-muted-foreground font-body">
//             Track Blessed Days in Islam — Quran & Hadith references
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;

//-----------------------

// import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import { hijriMonths } from "@/data/hijriCalendar";
// import { useAuth } from "@/contexts/AuthContext";
// import {
//   Moon,
//   Star,
//   BookOpen,
//   ArrowRight,
//   CalendarDays,
//   ScrollText,
//   Sparkles,
//   ShieldAlert,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";

// // Collect all holy days across months for "upcoming" display
// const allHolyDays = hijriMonths.flatMap((m) =>
//   m.holyDays.map((hd) => ({ ...hd, monthName: m.name, monthId: m.id }))
// );

// // Filter out Shab-e-Barat and then get featured days
// const featuredDays = allHolyDays
//   .filter(
//     (d) =>
//       (d.type === "major" || d.type === "fasting") &&
//       !d.title.includes("Shab-e-Barat") &&
//       !d.titleUrdu.includes("شب برات")
//   )
//   .slice(0, 6);

// const features = [
//   {
//     icon: CalendarDays,
//     title: "12 Hijri Months",
//     description:
//       "Browse every month with holy days highlighted and color-coded by type.",
//   },
//   {
//     icon: BookOpen,
//     title: "Quran & Hadith",
//     description:
//       "Each blessed day comes with authentic references from the Quran and Sunnah.",
//   },
//   {
//     icon: Star,
//     title: "Month Insights",
//     description:
//       "Discover the spiritual significance of each month with dedicated references.",
//   },
//   {
//     icon: ShieldAlert,
//     title: "Common Innovations in Pakistan",
//     description:
//       "Learn about widespread religious innovations and understand the authentic Islamic perspective with evidences.",
//   },
// ];

// const typeColors: Record<string, string> = {
//   major: "border-accent/40 bg-accent/10 text-accent",
//   fasting: "border-primary/40 bg-primary/10 text-primary",
//   celebration: "border-accent/40 bg-accent/10 text-accent",
//   mourning: "border-muted-foreground/30 bg-muted text-muted-foreground",
// };

// const Home = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const handleCalendarAccess = () => {
//     if (!user) {
//       navigate("/auth");
//     } else {
//       navigate("/calendar");
//     }
//   };

//   const handleInnovationsAccess = () => {
//     if (!user) {
//       navigate("/auth");
//     } else {
//       navigate("/innovations");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">

//         <div className="absolute inset-0 geometric-pattern" />
//         <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

//         <div className="container max-w-6xl mx-auto px-4 py-20 md:py-32 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="text-center max-w-3xl mx-auto"
//           >

//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2 }}
//               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-body font-medium mb-8"
//             >
//               <Sparkles className="w-3.5 h-3.5" />
//               Your guide to blessed days
//             </motion.div>

//             {/* Logo + Heading */}
//             <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
//               <motion.img
//                 src="/logo.png"
//                 alt="Barakah Calendar Logo"
//                 className="w-36 h-36 object-contain"
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.8 }}
//                 whileHover={{ scale: 1.05 }}
//               />

//               <h1 className="text-4xl md:text-7xl font-display font-bold text-foreground tracking-tight leading-[1.1] max-w-xl text-center md:text-left">
//                 Track Every{" "}
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
//                   Blessed Day
//                 </span>{" "}
//                 in Islam
//               </h1>
//             </div>

//             {/* Updated Description */}
//             <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-10 max-w-2xl mx-auto">
//               Explore the complete Hijri calendar with authentic Quran & Hadith
//               references for every holy day, and learn about common innovations
//               practiced in Pakistan with evidence-based explanations from the
//               Quran and Sunnah.
//             </p>

//             {/* Hero Buttons */}
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

//               <Button
//                 onClick={handleCalendarAccess}
//                 size="lg"
//                 className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20"
//               >
//                 <CalendarDays className="w-5 h-5" />
//                 Explore Calendar
//                 <ArrowRight className="w-4 h-4" />
//               </Button>

//               <Button
//                 onClick={handleInnovationsAccess}
//                 variant="outline"
//                 size="lg"
//                 className="gap-2 text-base px-8 py-6 rounded-xl"
//               >
//                 <ShieldAlert className="w-5 h-5" />
//                 Explore Innovations
//               </Button>

//             </div>
//           </motion.div>

//           {/* Floating moons */}
//           <motion.div
//             animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
//             transition={{ duration: 6, repeat: Infinity }}
//             className="absolute top-32 left-10 md:left-20 hidden md:block"
//           >
//             <Moon className="w-10 h-10 text-primary/20 fill-primary/5" />
//           </motion.div>

//           <motion.div
//             animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
//             transition={{ duration: 5, repeat: Infinity }}
//             className="absolute bottom-32 right-10 md:right-20 hidden md:block"
//           >
//             <Moon className="w-14 h-14 text-accent/20 fill-accent/5 scale-x-[-1]" />
//           </motion.div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 border-t border-border/50">
//         <div className="container max-w-6xl mx-auto px-4">

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-14"
//           >
//             <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
//               Everything You Need
//             </h2>

//             <p className="text-muted-foreground font-body max-w-md mx-auto">
//               A comprehensive Islamic calendar and educational resource designed
//               with authenticity and clarity.
//             </p>
//           </motion.div>

//           {/* Now 4 cards */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
//             {features.map((feature, i) => {
//               const Icon = feature.icon;

//               return (
//                 <motion.div
//                   key={feature.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                   className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
//                     <Icon className="w-6 h-6 text-primary" />
//                   </div>

//                   <h3 className="text-lg font-display font-bold text-foreground mb-2">
//                     {feature.title}
//                   </h3>

//                   <p className="text-sm text-muted-foreground font-body leading-relaxed">
//                     {feature.description}
//                   </p>
//                 </motion.div>
//               );
//             })}
//           </div>

//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-border/50 py-8">
//         <div className="container max-w-6xl mx-auto px-4 text-center">
//           <div className="flex items-center justify-center gap-2 mb-2">
//             <Moon className="w-4 h-4 text-accent fill-accent/30" />
//             <span className="font-display font-bold text-sm text-foreground">
//               Barakah Calendar
//             </span>
//           </div>

//           <p className="text-xs text-muted-foreground font-body">
//             Track Blessed Days in Islam — Quran & Hadith references
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;


import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { hijriMonths } from "@/data/hijriCalendar";
import { useAuth } from "@/contexts/AuthContext";
import {
  Moon,
  Star,
  BookOpen,
  ArrowRight,
  CalendarDays,
  Sparkles,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Collect all holy days across months
const allHolyDays = hijriMonths.flatMap((m) =>
  m.holyDays.map((hd) => ({ ...hd, monthName: m.name, monthId: m.id }))
);

// Filter featured days
const featuredDays = allHolyDays
  .filter(
    (d) =>
      (d.type === "major" || d.type === "fasting") &&
      !d.title.includes("Shab-e-Barat") &&
      !d.titleUrdu.includes("شب برات")
  )
  .slice(0, 6);

const features = [
  {
    icon: CalendarDays,
    title: "12 Hijri Months",
    description:
      "Browse every month with holy days highlighted and color-coded by type.",
  },
  {
    icon: BookOpen,
    title: "Quran & Hadith",
    description:
      "Each blessed day comes with authentic references from the Quran and Sunnah.",
  },
  {
    icon: Star,
    title: "Month Insights",
    description:
      "Discover the spiritual significance of each month with dedicated references.",
  },
  {
    icon: ShieldAlert,
    title: "Common Innovations in Pakistan",
    description:
      "Learn about widespread religious innovations and understand the authentic Islamic perspective with evidences.",
  },
];

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCalendarAccess = () => {
    if (!user) {
      navigate("/auth");
    } else {
      navigate("/calendar");
    }
  };

  const handleInnovationsAccess = () => {
    if (!user) {
      navigate("/auth");
    } else {
      navigate("/innovations");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 geometric-pattern" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container max-w-6xl mx-auto px-4 py-20 md:py-32 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-body font-medium mb-8"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Your guide to blessed days
            </motion.div>

            {/* Logo + Heading */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">

              <motion.img
                src="/logo.png"
                alt="Barakah Calendar Logo"
                className="w-36 h-36 object-contain"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
              />

              <h1 className="text-4xl md:text-7xl font-display font-bold text-foreground tracking-tight leading-[1.1] max-w-xl text-center md:text-left">
                Track Every{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Blessed Day
                </span>{" "}
                in Islam
              </h1>

            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-10 max-w-2xl mx-auto">
              Explore the complete Hijri calendar with authentic Quran & Hadith
              references for every holy day, and learn about common innovations
              practiced in Pakistan with evidence-based explanations from the
              Quran and Sunnah.
            </p>

            {/* Hero Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

              <Button
                onClick={handleCalendarAccess}
                size="lg"
                className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
              >
                <CalendarDays className="w-5 h-5" />
                Explore Calendar
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                onClick={handleInnovationsAccess}
                size="lg"
                className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
              >
                <ShieldAlert className="w-5 h-5" />
                Explore Innovations
                <ArrowRight className="w-4 h-4" />
              </Button>

            </div>

          </motion.div>

          {/* Floating moons */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-32 left-10 md:left-20 hidden md:block"
          >
            <Moon className="w-10 h-10 text-primary/20 fill-primary/5" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-32 right-10 md:right-20 hidden md:block"
          >
            <Moon className="w-14 h-14 text-accent/20 fill-accent/5 scale-x-[-1]" />
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/50">
        <div className="container max-w-6xl mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
              Everything You Need
            </h2>

            <p className="text-muted-foreground font-body max-w-md mx-auto">
              A comprehensive Islamic calendar and educational resource designed
              with authenticity and clarity.
            </p>
          </motion.div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">

            {features.map((feature, i) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-300"
                >

                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-display font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {feature.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center">

          <div className="flex items-center justify-center gap-2 mb-2">
            <Moon className="w-4 h-4 text-accent fill-accent/30" />
            <span className="font-display font-bold text-sm text-foreground">
              Barakah Calendar
            </span>
          </div>

          <p className="text-xs text-muted-foreground font-body">
            Track Blessed Days in Islam — Quran & Hadith references
          </p>

        </div>
      </footer>
    </div>
  );
};

export default Home;
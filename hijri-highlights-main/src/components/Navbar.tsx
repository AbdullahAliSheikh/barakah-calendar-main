// import { useLocation, Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Home, CalendarDays, Info } from "lucide-react"; // Using Info icon for About
// import UserMenu from "@/components/UserMenu";

// const Navbar = () => {
//   const location = useLocation();

//   const tabs = [
//     { path: "/", label: "Home", icon: Home },
//     { path: "/calendar", label: "Calendar", icon: CalendarDays },
//     { path: "/about", label: "About", icon: Info }, // Added About tab
//   ];

//   const isAuthPage =
//     location.pathname === "/auth" || location.pathname === "/reset-password";
//   if (isAuthPage) return null;

//   return (
//     <motion.nav
//       initial={{ opacity: 0, y: -10 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border"
//     >
//       <div className="container max-w-6xl mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2 group">
//             <motion.div
//               className="relative w-7 h-7"
//               whileHover={{ scale: 1.2 }}
//               transition={{ type: "spring", stiffness: 300, damping: 15 }}
//             >
//               <img
//                 src="/logo.png" // Make sure logo.png is in your public folder
//                 alt="Logo"
//                 className="w-full h-full object-contain"
//               />
//               <div className="absolute -inset-1 bg-accent/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
//             </motion.div>
//             <span className="font-display font-bold text-lg text-foreground tracking-tight hidden sm:block">
//               Barakah Calendar
//             </span>
//           </Link>

//           {/* Tabs */}
//           <div className="flex items-center gap-1 bg-secondary/50 rounded-xl p-1">
//             {tabs.map((tab) => {
//               const Icon = tab.icon;
//               const isActive = location.pathname === tab.path;
//               return (
//                 <Link key={tab.path} to={tab.path} className="relative">
//                   <div
//                     className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors relative z-10 ${
//                       isActive
//                         ? "text-primary-foreground"
//                         : "text-muted-foreground hover:text-foreground"
//                     }`}
//                   >
//                     <Icon className="w-4 h-4" />
//                     <span className="hidden sm:inline">{tab.label}</span>
//                   </div>
//                   {isActive && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute inset-0 bg-primary rounded-lg"
//                       transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
//                     />
//                   )}
//                 </Link>
//               );
//             })}
//           </div>

//           {/* User Menu */}
//           <UserMenu />
//         </div>
//       </div>
//     </motion.nav>
//   );
// };

// export default Navbar;
// import { useLocation, Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Home, CalendarDays, Info, ShieldAlert } from "lucide-react"; // Added ShieldAlert for Innovations
// import UserMenu from "@/components/UserMenu";

// const Navbar = () => {
//   const location = useLocation();

//   const tabs = [
//     { path: "/", label: "Home", icon: Home },
//     { path: "/calendar", label: "Calendar", icon: CalendarDays },
//     { path: "/innovations", label: "Innovations", icon: ShieldAlert }, // Added Innovations tab
//     { path: "/about", label: "About", icon: Info },
//   ];

//   const isAuthPage =
//     location.pathname === "/auth" || location.pathname === "/reset-password";
//   if (isAuthPage) return null;

//   return (
//     <motion.nav
//       initial={{ opacity: 0, y: -10 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border"
//     >
//       <div className="container max-w-6xl mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2 group">
//             <motion.div
//               className="relative w-7 h-7"
//               whileHover={{ scale: 1.2 }}
//               transition={{ type: "spring", stiffness: 300, damping: 15 }}
//             >
//               <img
//                 src="/logo.png"
//                 alt="Logo"
//                 className="w-full h-full object-contain"
//               />
//               <div className="absolute -inset-1 bg-accent/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
//             </motion.div>
//             <span className="font-display font-bold text-lg text-foreground tracking-tight hidden sm:block">
//               Barakah Calendar
//             </span>
//           </Link>

//           {/* Tabs */}
//           <div className="flex items-center gap-1 bg-secondary/50 rounded-xl p-1">
//             {tabs.map((tab) => {
//               const Icon = tab.icon;
//               const isActive = location.pathname === tab.path;
//               return (
//                 <Link key={tab.path} to={tab.path} className="relative">
//                   <div
//                     className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors relative z-10 ${
//                       isActive
//                         ? "text-primary-foreground"
//                         : "text-muted-foreground hover:text-foreground"
//                     }`}
//                   >
//                     <Icon className="w-4 h-4" />
//                     <span className="hidden sm:inline">{tab.label}</span>
//                   </div>
//                   {isActive && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute inset-0 bg-primary rounded-lg"
//                       transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
//                     />
//                   )}
//                 </Link>
//               );
//             })}
//           </div>

//           {/* User Menu */}
//           <UserMenu />
//         </div>
//       </div>
//     </motion.nav>
//   );
// };

// export default Navbar;

//real nav bar ends here

import { useLocation, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, CalendarDays, Info, ShieldAlert } from "lucide-react";
import UserMenu from "@/components/UserMenu";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const tabs = [
    { path: "/", label: "Home", icon: Home, protected: false },
    { path: "/calendar", label: "Calendar", icon: CalendarDays, protected: true },
    { path: "/innovations", label: "Innovations", icon: ShieldAlert, protected: true },
    { path: "/about", label: "About", icon: Info, protected: false },
  ];

  const isAuthPage =
    location.pathname === "/auth" || location.pathname === "/reset-password";
  if (isAuthPage) return null;

  const handleNavigation = (tab) => {
    if (tab.protected && !user) {
      navigate("/auth");
      return;
    }

    navigate(tab.path);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border"
    >
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              className="relative w-7 h-7"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
              <div className="absolute -inset-1 bg-accent/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>

            <span className="font-display font-bold text-lg text-foreground tracking-tight hidden sm:block">
              Barakah Calendar
            </span>
          </Link>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-secondary/50 rounded-xl p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.path;

              return (
                <button
                  key={tab.path}
                  onClick={() => handleNavigation(tab)}
                  className="relative"
                >
                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors relative z-10 ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary rounded-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* User Menu */}
          <UserMenu />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
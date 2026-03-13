// import { useState } from "react";
// import { motion } from "framer-motion";
// import { supabase } from "@/integrations/supabase/client";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Moon, Mail, Lock, User, ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [displayName, setDisplayName] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [forgotPassword, setForgotPassword] = useState(false);
//   const navigate = useNavigate();

//   const handleAuth = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (forgotPassword) {
//         const { error } = await supabase.auth.resetPasswordForEmail(email, {
//           redirectTo: `${window.location.origin}/reset-password`,
//         });
//         if (error) throw error;
//         toast.success("Password reset email sent! Check your inbox.");
//         setForgotPassword(false);
//       } else if (isLogin) {
//         const { error } = await supabase.auth.signInWithPassword({ email, password });
//         if (error) throw error;
//         toast.success("Welcome back!");
//         navigate("/");
//       } else {
//         const { error } = await supabase.auth.signUp({
//           email,
//           password,
//           options: {
//             data: { display_name: displayName },
//             emailRedirectTo: window.location.origin,
//           },
//         });
//         if (error) throw error;
//         toast.success("Account created! Check your email for verification.");
//       }
//     } catch (error: any) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background geometric-pattern flex items-center justify-center px-4">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md"
//       >
//         <button
//           onClick={() => navigate("/")}
//           className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
//         >
//           <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
//           <span className="text-sm font-body">Back to calendar</span>
//         </button>

//         <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
//           <div className="flex items-center justify-center gap-2 mb-6">
//             <Moon className="w-5 h-5 text-accent fill-accent/30" />
//             <h1 className="text-2xl font-display font-bold text-foreground">
//               {forgotPassword ? "Reset Password" : isLogin ? "Welcome Back" : "Join Barakah Calendar"}
//             </h1>
//           </div>

//           <p className="text-center text-muted-foreground text-sm mb-8 font-body">
//             {forgotPassword
//               ? "Enter your email to receive a reset link"
//               : isLogin
//               ? "Sign in to receive holy day notifications"
//               : "Create an account to track blessed days"}
//           </p>

//           <form onSubmit={handleAuth} className="space-y-4">
//             {!isLogin && !forgotPassword && (
//               <div className="relative">
//                 <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Display Name"
//                   value={displayName}
//                   onChange={(e) => setDisplayName(e.target.value)}
//                   className="pl-10 bg-secondary border-border"
//                 />
//               </div>
//             )}

//             <div className="relative">
//               <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
//               <Input
//                 type="email"
//                 placeholder="Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="pl-10 bg-secondary border-border"
//               />
//             </div>

//             {!forgotPassword && (
//               <div className="relative">
//                 <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
//                 <Input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   minLength={6}
//                   className="pl-10 bg-secondary border-border"
//                 />
//               </div>
//             )}

//             <Button type="submit" className="w-full" disabled={loading}>
//               {loading
//                 ? "Please wait..."
//                 : forgotPassword
//                 ? "Send Reset Link"
//                 : isLogin
//                 ? "Sign In"
//                 : "Create Account"}
//             </Button>
//           </form>

//           <div className="mt-6 text-center space-y-2">
//             {!forgotPassword && (
//               <button
//                 onClick={() => setForgotPassword(true)}
//                 className="text-xs text-muted-foreground hover:text-primary transition-colors font-body"
//               >
//                 Forgot password?
//               </button>
//             )}
//             <div>
//               <button
//                 onClick={() => {
//                   setIsLogin(!isLogin);
//                   setForgotPassword(false);
//                 }}
//                 className="text-sm text-primary hover:text-primary/80 transition-colors font-body"
//               >
//                 {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Auth;


// real auht ends here

import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Moon, Mail, Lock, User, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (forgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) throw error;

        toast.success("Password reset email sent! Check your inbox.");
        setForgotPassword(false);
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        toast.success("Welcome back!");
        navigate("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: displayName },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        toast.success("Account created! Check your email for verification.");
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background geometric-pattern flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-body">Back to calendar</span>
        </button>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Moon className="w-5 h-5 text-accent fill-accent/30" />
            <h1 className="text-2xl font-display font-bold text-foreground">
              {forgotPassword
                ? "Reset Password"
                : isLogin
                ? "Welcome Back"
                : "Join Barakah Calendar"}
            </h1>
          </div>

          {/* Updated description */}
          <p className="text-center text-muted-foreground text-sm mb-8 font-body">
            {forgotPassword
              ? "Enter your email to receive a reset link"
              : isLogin
              ? "Sign in to access the calendar or common innovations in pakistan"
              : "Create an account to access the calendar and common innovations in pakistan"}
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && !forgotPassword && (
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Display Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="pl-10 bg-secondary border-border"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-10 bg-secondary border-border"
              />
            </div>

            {!forgotPassword && (
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="pl-10 bg-secondary border-border"
                />
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading
                ? "Please wait..."
                : forgotPassword
                ? "Send Reset Link"
                : isLogin
                ? "Sign In"
                : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-2">
            {!forgotPassword && (
              <button
                onClick={() => setForgotPassword(true)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors font-body"
              >
                Forgot password?
              </button>
            )}

            <div>
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setForgotPassword(false);
                }}
                className="text-sm text-primary hover:text-primary/80 transition-colors font-body"
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
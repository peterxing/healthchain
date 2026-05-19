import { NavLink, useLocation } from "react-router-dom";
import { Home, FileText, Plus, Users, Wallet } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const tabs = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: FileText, label: "Records", path: "/records" },
  { icon: Plus, label: "Add", path: "/records/new", primary: true },
  { icon: Users, label: "Providers", path: "/providers" },
  { icon: Wallet, label: "Wallet", path: "/wallet" },
];

export function TabBar() {
  const location = useLocation();
  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 28, delay: 0.1 }}
      className="fixed bottom-0 left-0 right-0 z-50 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto max-w-xl px-4 pb-4 pt-2">
        <div className="bg-background/80 backdrop-blur-xl border border-border rounded-full shadow-float flex items-center justify-around px-2 py-1.5">
          {tabs.map((tab) => {
            const active = location.pathname === tab.path ||
              (tab.path !== "/dashboard" && location.pathname.startsWith(tab.path) && !tab.primary);
            const Icon = tab.icon;
            if (tab.primary) {
              return (
                <NavLink key={tab.path} to={tab.path} className="relative -mt-5 mx-1">
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                    className="h-12 w-12 rounded-full bg-foreground shadow-float flex items-center justify-center text-background"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </motion.div>
                </NavLink>
              );
            }
            return (
              <NavLink key={tab.path} to={tab.path} className="flex-1">
                <motion.div
                  whileTap={{ scale: 0.94 }}
                  className={cn(
                    "relative flex flex-col items-center gap-0.5 py-2 rounded-full transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground/80",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-1 bg-surface-muted rounded-full -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="h-[18px] w-[18px] relative z-10" strokeWidth={active ? 2.2 : 1.8} />
                  <span className="text-[10px] font-medium relative z-10">{tab.label}</span>
                </motion.div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

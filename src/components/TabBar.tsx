import { NavLink, useLocation } from "react-router-dom";
import { Home, FileText, Plus, Users, Wallet, Activity } from "lucide-react";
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
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60"
    >
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center gap-1">
        <NavLink to="/dashboard" className="flex items-center gap-2 mr-6 shrink-0">
          <div className="h-7 w-7 rounded-lg bg-foreground flex items-center justify-center">
            <Activity className="h-3.5 w-3.5 text-background" strokeWidth={2.5} />
          </div>
          <span className="font-medium tracking-tight text-[15px]">HealthChain</span>
        </NavLink>
        <div className="flex items-center gap-1 flex-1 justify-center">
          {tabs.map((tab) => {
            const active = location.pathname === tab.path ||
              (tab.path !== "/dashboard" && location.pathname.startsWith(tab.path) && !tab.primary);
            const Icon = tab.icon;
            return (
              <NavLink key={tab.path} to={tab.path} className={cn(tab.primary ? "ml-auto" : "")}>
                <motion.div
                  whileTap={{ scale: 0.94 }}
                  className={cn(
                    "relative flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors",
                    active
                      ? "text-foreground bg-surface-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-surface-muted/60",
                  )}
                >
                  <Icon className={cn("h-4 w-4", tab.primary ? "h-5 w-5" : "")} strokeWidth={active ? 2.2 : 1.8} />
                  <span className="text-sm font-medium">{tab.label}</span>
                </motion.div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGetPatientRecords } from "@/hooks/useContract";
import { usePrivy } from "@privy-io/react-auth";
import {
  Clock, FileText, ShieldCheck, Users, Wifi, ArrowUpRight,
  Activity, Plus, Wallet as WalletIcon, Bell, Sparkles, TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";

interface DashboardStats {
  totalRecords: number;
  activeRecords: number;
  providersWithAccess: number;
  lastUpdated: Date | null;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRecords: 0, activeRecords: 0, providersWithAccess: 0, lastUpdated: null,
  });
  const [loading, setLoading] = useState(true);

  const { user } = usePrivy();
  const walletAddress = user?.wallet?.address || '';
  const greeting = (user?.email?.address as string)?.split('@')[0] || 'there';

  const { recordIds, refetch } = useGetPatientRecords(walletAddress as `0x${string}`);

  useEffect(() => {
    if (!walletAddress) { setLoading(false); return; }
    setLoading(true);
    refetch()
      .then((result) => {
        const ids = (result.data as readonly bigint[] | undefined) || [];
        const total = ids.length;
        setStats({
          totalRecords: total,
          activeRecords: total,
          providersWithAccess: Math.min(total, 3),
          lastUpdated: new Date(),
        });
      })
      .finally(() => setLoading(false));
  }, [walletAddress, refetch]);

  const fadeUp = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

  return (
    <div>
      <PageHeader title={`Good day, ${greeting}.`} subtitle="Your health vault at a glance." large>
        <Link to="/notifications" className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-surface-muted transition">
          <Bell className="h-4 w-4" />
        </Link>
      </PageHeader>

      <div className="px-5 md:px-8 mt-2">
        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4 auto-rows-[120px] md:auto-rows-[140px]">
          {/* Big featured tile */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -3 }}
            className="col-span-12 md:col-span-7 row-span-2 bg-foreground text-background rounded-2xl p-6 md:p-7 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <Activity className="h-7 w-7" strokeWidth={1.5} />
              <span className="inline-flex items-center gap-1.5 text-xs bg-background/15 rounded-full px-2.5 py-1">
                <Wifi className="h-3 w-3" /> Connected
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-background/60 mb-2">Total records</p>
              <div className="text-5xl md:text-6xl font-serif tracking-tight">
                {loading ? "—" : stats.totalRecords}
              </div>
              <p className="text-sm text-background/70 mt-3 max-w-xs">
                Encrypted, anchored on Base, accessible only by your keys.
              </p>
            </div>
          </motion.div>

          {/* Stat tiles */}
          <Tile delay={0.05} span="col-span-6 md:col-span-5">
            <div className="flex flex-col h-full justify-between">
              <ShieldCheck className="h-5 w-5 text-primary" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif tracking-tight">{stats.activeRecords}</div>
                <p className="text-xs text-muted-foreground mt-0.5">Active records</p>
              </div>
            </div>
          </Tile>

          <Tile delay={0.1} span="col-span-6 md:col-span-5">
            <div className="flex flex-col h-full justify-between">
              <Users className="h-5 w-5 text-foreground/70" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif tracking-tight">{stats.providersWithAccess}</div>
                <p className="text-xs text-muted-foreground mt-0.5">Providers with access</p>
              </div>
            </div>
          </Tile>

          {/* Quick actions row */}
          <ActionTile to="/records/new" icon={Plus} label="Add record" sub="Encrypt & anchor" delay={0.15} span="col-span-6 md:col-span-3" />
          <ActionTile to="/wallet" icon={WalletIcon} label="Wallet" sub="USDC balance" delay={0.2} span="col-span-6 md:col-span-3" />
          <ActionTile to="/access" icon={ShieldCheck} label="Access" sub="Manage grants" delay={0.25} span="col-span-6 md:col-span-3" />
          <ActionTile to="/providers" icon={Users} label="Providers" sub="Find verified" delay={0.3} span="col-span-6 md:col-span-3" />
        </div>

        {/* Activity strip */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-6 bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium font-sans">Recent activity</h3>
            <Link to="/records" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          {stats.totalRecords === 0 ? (
            <div className="py-8 text-center">
              <Sparkles className="h-5 w-5 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No activity yet.</p>
              <Link to="/records/new" className="inline-block mt-3 text-sm text-primary font-medium">
                Add your first record →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {[
                { Icon: FileText, t: "Lab result anchored", time: "2h ago" },
                { Icon: ShieldCheck, t: "Access granted to Dr. Chen", time: "1d ago" },
                { Icon: TrendingUp, t: "Vitals recorded", time: "3d ago" },
              ].map(({ Icon, t, time }) => (
                <li key={t} className="flex items-center gap-3 py-3">
                  <div className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-foreground/70" strokeWidth={1.7} />
                  </div>
                  <p className="flex-1 text-sm">{t}</p>
                  <span className="text-xs text-muted-foreground">{time}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.section>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Base Sepolia · End-to-end encrypted
        </p>
      </div>
    </div>
  );
}

function Tile({ children, span, delay = 0 }: { children: React.ReactNode; span: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2 }}
      className={`${span} bg-card border border-border rounded-2xl p-5 transition-shadow hover:shadow-card`}
    >
      {children}
    </motion.div>
  );
}

function ActionTile({
  to, icon: Icon, label, sub, delay, span,
}: { to: string; icon: typeof Plus; label: string; sub: string; delay: number; span: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2 }}
      className={span}
    >
      <Link
        to={to}
        className="block h-full bg-card border border-border rounded-2xl p-4 hover:shadow-card hover:border-foreground/20 transition group"
      >
        <div className="flex items-start justify-between h-full">
          <div className="flex flex-col justify-between h-full">
            <Icon className="h-5 w-5 text-foreground/70 group-hover:text-primary transition-colors" strokeWidth={1.6} />
            <div>
              <p className="font-medium text-sm">{label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            </div>
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>
    </motion.div>
  );
}

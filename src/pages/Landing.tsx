import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Sparkles,
  Lock,
  Activity,
  ArrowUpRight,
  ArrowRight,
  FileText,
  Database,
  CreditCard,
  Users,
  Zap,
} from "lucide-react";
import { privyConfigured } from "@/lib/privy";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import heroImage from "@/assets/landing-hero.jpg";
import vaultImage from "@/assets/landing-vault.jpg";
import timelineImage from "@/assets/landing-timeline.jpg";

export default function Landing() {
  const navigate = useNavigate();
  const { handleLogin, isReady, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isReady && isAuthenticated) navigate("/dashboard", { replace: true });
  }, [isReady, isAuthenticated, navigate]);

  const onLoginClick = () => {
    if (!privyConfigured) {
      toast.message("Privy not configured", {
        description: "Add VITE_PRIVY_APP_ID to enable email login. Continuing as guest.",
      });
      navigate("/dashboard");
      return;
    }
    handleLogin();
  };

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-3.5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-foreground flex items-center justify-center">
              <Activity className="h-3.5 w-3.5 text-background" strokeWidth={2.5} />
            </div>
            <span className="font-medium tracking-tight text-[15px]">HealthChain</span>
          </Link>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <a href="#features" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">Features</a>
            <a href="#how" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">How it works</a>
            <button
              onClick={onLoginClick}
              className="ml-2 bg-foreground text-background rounded-full px-4 py-1.5 text-[13px] font-medium hover:opacity-90 transition"
            >
              Sign in
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-3 py-1 text-xs text-muted-foreground mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Live on Base Sepolia
          </motion.div>
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-tight"
          >
            Your medical records,
            <br />
            <em className="text-primary not-italic">finally yours.</em>
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto font-sans"
          >
            A patient-owned health vault, encrypted on IPFS and anchored on Base.
            You decide who reads, when, and for how long.
          </motion.p>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <button
              onClick={onLoginClick}
              className="group bg-foreground text-background rounded-full pl-5 pr-2 py-2 font-medium text-sm flex items-center gap-3 hover:opacity-90 transition"
            >
              Get started
              <span className="h-7 w-7 rounded-full bg-background/15 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
            <Link
              to="/dashboard"
              className="text-sm font-medium px-5 py-2.5 rounded-full border border-border hover:bg-surface-muted transition"
            >
              View demo
            </Link>
          </motion.div>

          {/* Hero illustration */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative mt-16 mx-auto max-w-4xl"
          >
            <div className="rounded-3xl overflow-hidden border border-border bg-surface shadow-float">
              <img
                src={heroImage}
                alt="HealthChain — your medical records, encrypted and anchored on Base"
                width={1600}
                height={1200}
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento Features */}
      <section id="features" className="px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Capabilities</p>
              <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl">Built for sovereign healthcare.</h2>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-12 gap-4 md:gap-5 auto-rows-[160px] md:auto-rows-[180px]">
            <BentoTile
              colSpan="col-span-12 md:col-span-7"
              rowSpan="row-span-2"
              delay={0}
              accent
            >
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 h-full">
                <div className="sm:col-span-3 flex flex-col h-full justify-between">
                  <Shield className="h-8 w-8 text-background" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-3xl md:text-4xl text-background tracking-tight font-serif leading-[1.1]">
                      Cryptographic proof for every record.
                    </h3>
                    <p className="text-background/80 mt-3 text-sm max-w-md font-sans">
                      Anchored on Base L2. Verifiable. Immutable. Yours.
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-2 hidden sm:flex items-center justify-center rounded-xl overflow-hidden bg-background/5">
                  <img
                    src={vaultImage}
                    alt="Patient holding an encrypted medical record"
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-12 md:col-span-5" rowSpan="row-span-1" delay={0.05}>
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-foreground/70 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h4 className="font-medium text-base">End-to-end encrypted</h4>
                  <p className="text-sm text-muted-foreground mt-1">Files stored on IPFS, encrypted with keys only you hold.</p>
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-6 md:col-span-5" rowSpan="row-span-1" delay={0.1}>
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-foreground/70 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h4 className="font-medium text-base">One-tap access</h4>
                  <p className="text-sm text-muted-foreground mt-1">Grant or revoke in a single signed transaction.</p>
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-6 md:col-span-4" rowSpan="row-span-2" delay={0.15} filled>
              <div className="flex flex-col h-full justify-between">
                <Activity className="h-6 w-6 text-primary" strokeWidth={1.5} />
                <div>
                  <div className="text-4xl font-serif tracking-tight">99.8%</div>
                  <p className="text-xs text-muted-foreground mt-1">Uptime since launch</p>
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-12 md:col-span-8" rowSpan="row-span-1" delay={0.2}>
              <div className="flex items-center gap-4 h-full">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="h-4 w-4 text-primary" strokeWidth={1.8} />
                    <h4 className="font-medium">Unified health timeline</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Vitals, labs, prescriptions, imaging — one chronological view.</p>
                </div>
                <div className="hidden sm:block h-full w-44 md:w-56 shrink-0 rounded-lg overflow-hidden bg-surface-muted">
                  <img
                    src={timelineImage}
                    alt="Timeline of medical events: pills, heart, labs, appointments"
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-6 md:col-span-4" rowSpan="row-span-1" delay={0.25}>
              <div className="flex items-start gap-3">
                <CreditCard className="h-5 w-5 text-foreground/70 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h4 className="font-medium text-base">USDC payments</h4>
                  <p className="text-sm text-muted-foreground mt-1">Charge for record access. Instant settlement.</p>
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-6 md:col-span-4" rowSpan="row-span-1" delay={0.3}>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-foreground/70 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h4 className="font-medium text-base">Verified providers</h4>
                  <p className="text-sm text-muted-foreground mt-1">On-chain credentials. No phishing.</p>
                </div>
              </div>
            </BentoTile>

            <BentoTile colSpan="col-span-12 md:col-span-4" rowSpan="row-span-1" delay={0.35} filled>
              <div className="flex flex-col h-full justify-between">
                <Database className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <div>
                  <div className="text-2xl font-serif tracking-tight">10k+ records</div>
                  <p className="text-xs text-muted-foreground mt-0.5">Securely anchored.</p>
                </div>
              </div>
            </BentoTile>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Workflow</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl mb-12">Three steps. Zero intermediaries.</h2>
          <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
            {[
              { n: "01", t: "Upload & encrypt", d: "Records are encrypted locally before they touch IPFS. Your keys, your data." },
              { n: "02", t: "Anchor on Base", d: "Metadata is anchored on Base L2, creating an immutable audit trail." },
              { n: "03", t: "Share on your terms", d: "Grant time-bound access to any provider. Revoke any time." },
            ].map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card p-8"
              >
                <div className="text-xs font-mono text-muted-foreground mb-6">{step.n}</div>
                <h3 className="text-2xl font-serif tracking-tight mb-3">{step.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl bg-foreground text-background rounded-3xl px-8 py-16 md:py-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl tracking-tight font-serif max-w-2xl mx-auto leading-[1.1]">
            Take ownership of your <em className="text-primary not-italic">health data.</em>
          </h2>
          <p className="text-background/70 mt-4 max-w-md mx-auto font-sans">
            Free. Open. No middlemen between you and your records.
          </p>
          <button
            onClick={onLoginClick}
            className="mt-8 group bg-background text-foreground rounded-full pl-5 pr-2 py-2 font-medium text-sm inline-flex items-center gap-3 hover:opacity-90 transition"
          >
            Get started
            <span className="h-7 w-7 rounded-full bg-foreground/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border/60">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5" />
            <span>HealthChain · Built on Base L2</span>
          </div>
          <p>© 2026 HealthChain</p>
        </div>
      </footer>
    </div>
  );
}

function BentoTile({
  children,
  colSpan,
  rowSpan,
  delay = 0,
  accent,
  filled,
}: {
  children: React.ReactNode;
  colSpan: string;
  rowSpan: string;
  delay?: number;
  accent?: boolean;
  filled?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -3 }}
      className={`${colSpan} ${rowSpan} rounded-2xl p-5 md:p-6 border transition-shadow hover:shadow-card ${
        accent
          ? "bg-foreground border-foreground text-background"
          : filled
            ? "bg-surface border-border"
            : "bg-card border-border"
      }`}
    >
      {children}
    </motion.div>
  );
}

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
            <a href="#security" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">Security</a>
            <a href="#how" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">How it works</a>
            <a href="#privacy" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">Privacy</a>
            <a href="#pricing" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">Pricing</a>
            <a href="#about" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">About</a>
            <a href="#contact" className="hidden md:inline-block px-3 py-1.5 hover:text-foreground transition">Contact</a>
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

      {/* Security */}
      <section id="security" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Security</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl mb-12">Your data, encrypted end-to-end.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-8">
              <Lock className="h-8 w-8 mb-4" />
              <h3 className="text-xl font-serif mb-2">End-to-end encryption</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Records are encrypted on your device before they ever reach IPFS. Only you hold the decryption keys.</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <Shield className="h-8 w-8 mb-4" />
              <h3 className="text-xl font-serif mb-2">Blockchain anchored</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Every record hash is anchored on Base L2, creating an immutable, verifiable audit trail no one can tamper with.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Privacy</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl mb-12">You control who sees what.</h2>
          <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
            <div className="bg-card p-8">
              <h3 className="text-2xl font-serif tracking-tight mb-3">Granular access</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Grant per-record access to specific providers. Set expiration dates. Revoke anytime.</p>
            </div>
            <div className="bg-card p-8">
              <h3 className="text-2xl font-serif tracking-tight mb-3">No data mining</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">We never sell or mine your data. No ads, no third-party tracking, no middlemen.</p>
            </div>
            <div className="bg-card p-8">
              <h3 className="text-2xl font-serif tracking-tight mb-3">HIPAA-conscious</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Designed with HIPAA compliance principles. Full audit log of every access granted or revoked.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl mb-12">Free for patients. Fair for providers.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-foreground text-background rounded-2xl p-8">
              <h3 className="text-xl font-serif mb-2">Patients</h3>
              <p className="text-5xl font-serif mb-4">Free</p>
              <ul className="space-y-2 text-sm text-background/80">
                <li className="flex items-center gap-2">Unlimited record storage</li>
                <li className="flex items-center gap-2">End-to-end encryption</li>
                <li className="flex items-center gap-2">Control access grants</li>
                <li className="flex items-center gap-2">Real-time vitals tracking</li>
              </ul>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-xl font-serif mb-2">Providers</h3>
              <p className="text-5xl font-serif mb-4">Pay-per-access</p>
              <p className="text-sm text-muted-foreground leading-relaxed">Pay only for the records you access, in USDC. No subscriptions. No hidden fees. Transparent pricing on-chain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">About</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-2xl mb-6">Building the future of patient-owned health data.</h2>
          <p className="text-base text-muted-foreground max-w-3xl leading-relaxed mb-8">
            HealthChain is an open-source platform that gives patients full ownership of their medical records. 
            By combining IPFS storage, blockchain anchoring, and smart contract access control, 
            we eliminate the intermediaries that fragment healthcare data today.
          </p>
          <div className="flex gap-4 text-sm">
            <a href="https://github.com/Mosss-OS/healthchain" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              GitHub →
            </a>
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              Deployed on Vercel →
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 pb-24 border-t border-border/60 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Contact</p>
          <h2 className="text-4xl md:text-5xl tracking-tight max-w-xl mb-6">Get in touch.</h2>
          <p className="text-base text-muted-foreground max-w-md leading-relaxed mb-6">
            Questions, feedback, or interested in integrating? We'd love to hear from you.
          </p>
          <a href="mailto:support@healthchain.app" className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:underline">
            support@healthchain.app →
          </a>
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
      <footer className="px-6 py-12 border-t border-border/60">
        <div className="mx-auto max-w-6xl grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4" />
              <span className="font-medium">HealthChain</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">Patient-owned medical records on Base L2 blockchain.</p>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-xs uppercase tracking-wider text-muted-foreground">Product</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition">Features</a></li>
              <li><a href="#security" className="hover:text-foreground transition">Security</a></li>
              <li><a href="#privacy" className="hover:text-foreground transition">Privacy</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-xs uppercase tracking-wider text-muted-foreground">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground transition">About</a></li>
              <li><a href="https://github.com/Mosss-OS/healthchain" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">GitHub</a></li>
              <li><a href="#contact" className="hover:text-foreground transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-xs uppercase tracking-wider text-muted-foreground">Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#privacy" className="hover:text-foreground transition">Privacy Policy</a></li>
              <li><a href="#security" className="hover:text-foreground transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 HealthChain. Built on Base L2.</p>
          <p>Not medical advice. Always consult your healthcare provider.</p>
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

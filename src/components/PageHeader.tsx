import { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  back?: boolean;
  backTo?: string;
  action?: ReactNode;
  large?: boolean;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, back, backTo, action, large, children }: Props) {
  const navigate = useNavigate();
  const showBack = back || !!backTo;

  const handleBack = () => {
    if (backTo) navigate(backTo);
    else navigate(-1);
  };

  return (
    <header className="px-5 md:px-8 pt-[max(1.25rem,env(safe-area-inset-top))] pb-3">
      <div className="flex items-center justify-between gap-3 h-10">
        {showBack ? (
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleBack}
            className="flex items-center gap-1 text-foreground/70 hover:text-foreground -ml-1 text-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </motion.button>
        ) : <span />}
        {!large && <h2 className="text-base font-medium font-sans">{title}</h2>}
        <div className="min-w-[28px] flex justify-end items-center gap-2">{action}{children}</div>
      </div>
      {large && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="pt-4 pb-2"
        >
          <h1 className="text-[2.5rem] md:text-[3rem] leading-[1.05] tracking-tight">{title}</h1>
          {subtitle && <p className="text-muted-foreground text-base mt-2 font-sans">{subtitle}</p>}
        </motion.div>
      )}
    </header>
  );
}

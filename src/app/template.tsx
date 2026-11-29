"use client";
import { motion } from "framer-motion";

// App Router re-mounts template.tsx on every navigation, so this fade/rise runs on each route change.
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

function AuthFeedback(prop) {
  const firstName = prop.name?.trim().split(" ")[0] || "there";

  const duration = 3000; // Duration in milliseconds (3 seconds)
  useEffect(() => {
    if (!prop.show) return;

    const timer = setTimeout(() => {
      prop.setShow(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [prop.show, duration]);

  return (
    // wrapper handles the centering, so framer-motion's transform isn't fighting a translate
    <div className="fixed top-5 inset-x-0 z-[10000] flex justify-center px-5 pointer-events-none">
      <AnimatePresence>
        {prop.show && (
          <motion.div
            key="login-toast"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="pointer-events-auto relative overflow-hidden flex items-center gap-3 rounded-xl border border-sky-400/20 bg-[#0d0f1a] pl-3 pr-4 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.8)]"
          >
            {/* check icon */}
            <div className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center bg-[linear-gradient(90deg,#61eb96,#59d88a,#0ee9b6)] text-slate-900 text-sm font-bold">
              ✓
            </div>

            <div>
              <p className="text-sm font-semibold text-white leading-tight">
                Welcome back, {firstName}!
              </p>
              <p className="text-[11px] mt-1 text-slate-500">
                You're logged in.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AuthFeedback;

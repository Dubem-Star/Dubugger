import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

function SignIn(prop) {
  const [mode, setMode] = useState("signup"); // "signup" | "login"
  const [showPassword, setShowPassword] = useState(false);
  const submitBtnContent = useRef(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // close on Escape Key
  useEffect(() => {
    if (!prop.showSignIn) return;
    const onKey = (e) => {
      if (e.key === "Escape") prop.setShowSignIn(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prop.showSignIn]);

  {
    /* ***************SIGN-IN FUNCTION***************** */
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    prop.setName(data.name);
    const response = await fetch("https://dubugger.vercel.app/api/signIn", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userData: data,
        userHistory: mode === "signup" ? prop.messages : null,
        mode: submitBtnContent.current.textContent,
      }),
    });

    const result = await response.json();
    if (result.status) {
      // alert(result.message);
      prop.setIsLoggedIn(true);
      prop.setShow(true);
      prop.setShowSignIn(false);
      prop.setFirstLetter(
        data.name ? data.name[0].toUpperCase() : data.email[0].toUpperCase(),
      );
      localStorage.setItem("isLoggedIn", "true");
      setIsSubmitted(false);
    } else {
      alert(result.message);
      setIsSubmitted(false);
    }
  }

  const inputClass =
    "w-full rounded-lg bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-base text-slate-200 outline-none placeholder:text-slate-600 focus:border-sky-400/40 transition-colors auth-input";

  return (
    <AnimatePresence>
      {prop.showSignIn && (
        // Backdrop (also centers the card, so no translate(-50%) fighting framer-motion)
        <motion.div
          key="signin-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => prop.setShowSignIn(false)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-md px-5"
        >
          {/* Card */}
          <motion.div
            key="signin-card"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] max-h-[90vh] overflow-y-auto rounded-2xl border border-sky-400/20 bg-[#0d0f1a] p-6 md:p-8 "
          >
            {/* X button */}
            <button
              onClick={() => prop.setShowSignIn(false)}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Heading */}
            <h2 className="text-xl font-bold text-white mb-1">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h2>
            <p className="text-[13px] text-slate-500 mb-6">
              {mode === "signup"
                ? "Save your chats and pick up where you left off."
                : "Log in to continue with Dubby."}
            </p>

            {/* Form */}
            <form
              onSubmit={(e) => {
                setIsSubmitted(true);
                handleSubmit(e);
              }}
              className="flex flex-col gap-5"
            >
              {mode === "signup" && (
                <input
                  name="name"
                  type="text"
                  placeholder="Full name"
                  required
                  className={inputClass}
                />
              )}

              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                className={inputClass}
              />

              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  minLength={6}
                  className={`${inputClass} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button
                type="submit"
                ref={submitBtnContent}
                className="relative mt-2 w-full rounded-lg py-2.5 text-sm font-semibold text-slate-900 bg-[linear-gradient(90deg,#61eb96,#59d88a,#0ee9b6)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span
                  className={`${isSubmitted ? "opacity-100" : "opacity-0"} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-e-transparent align-[-0.125em]`}
                  role="status"
                ></span>
                <span
                  className={`${isSubmitted ? "opacity-0" : "opacity-100"}`}
                >
                  {" "}
                  {mode === "signup" ? "Sign up" : "Log in"}
                </span>{" "}
              </button>
            </form>

            {/* Switch mode */}
            <p className="mt-5 text-center text-[13px] text-slate-500">
              {mode === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <button
                type="button"
                onClick={() => setMode(mode === "signup" ? "login" : "signup")}
                className="text-[#61eb96] hover:underline cursor-pointer"
              >
                {mode === "signup" ? "Log in" : "Sign up"}
              </button>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SignIn;

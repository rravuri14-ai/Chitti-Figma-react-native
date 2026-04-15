import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import logoImage from "figma:asset/8743f5b5064230abe49ac98bc30f5433dcb6c165.png";

export function Splash() {
  const navigate = useNavigate();
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    const skipTimer = setTimeout(() => {
      setShowSkip(true);
    }, 3000);

    const navigateTimer = setTimeout(() => {
      navigate("/login");
    }, 6000);

    return () => {
      clearTimeout(skipTimer);
      clearTimeout(navigateTimer);
    };
  }, [navigate]);

  const handleSkip = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#0267ff] via-[#0267ff] to-[#002d79] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-48 -translate-x-48" />

      {/* Skip Button */}
      <AnimatePresence>
        {showSkip && (
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={handleSkip}
            className="absolute top-6 right-6 z-50 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-colors"
          >
            <span className="text-sm font-semibold">Skip</span>
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col items-center gap-8 relative z-10"
        >
          {/* Logo Container */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white rounded-[32px] p-12 shadow-2xl"
          >
            <img
              src={logoImage}
              alt="Chitti Logo"
              className="w-40 h-40 object-contain"
            />
          </motion.div>

          {/* Brand Text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-white text-5xl font-bold mb-3 tracking-tight">CHITTI</h1>
            <p className="text-white/90 text-lg font-medium">Your Town. In Your Pocket.</p>
          </motion.div>

          {/* Loading Dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex gap-2.5 mt-4"
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
              className="w-2.5 h-2.5 bg-white rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              className="w-2.5 h-2.5 bg-white rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
              className="w-2.5 h-2.5 bg-white rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="text-white/60 text-xs">Connecting Local Services</p>
      </motion.div>
    </div>
  );
}

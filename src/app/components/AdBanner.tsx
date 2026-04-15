import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Award, Megaphone, Store, ChevronRight } from "lucide-react";
import { Link } from "react-router";

const ads = [
  {
    id: 1,
    icon: TrendingUp,
    title: "Become an Affiliate",
    description: "Earn up to ₹30,000 per month",
    link: "/affiliate-registration",
    gradient: "from-[#0267ff] to-[#002d79]",
  },
  {
    id: 2,
    icon: Award,
    title: "Franchise Partner",
    description: "Get dedicated 20-30 km area rights",
    link: "/franchise-registration",
    gradient: "from-[#002d79] to-[#0267ff]",
  },
  {
    id: 3,
    icon: Megaphone,
    title: "Promote Your Business",
    description: "In-app ads to connect with locals",
    link: "/business-promotion",
    gradient: "from-[#0267ff] to-[#002d79]",
  },
  {
    id: 4,
    icon: Store,
    title: "Register Your Business",
    description: "List your shop, service or work",
    link: "/self-registration",
    gradient: "from-[#002d79] to-[#0267ff]",
  },
];

export function AdBanner() {
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % ads.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentAd = ads[currentAdIndex];

  return (
    <div className="px-4 py-2">
      <div className="flex items-center justify-between mb-1 px-1">
        <span className="text-[10px] text-gray-400 font-medium">Sponsored</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentAd.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <Link to={currentAd.link}>
            <div className={`bg-gradient-to-r ${currentAd.gradient} rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow`}>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <currentAd.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-xs mb-0.5">{currentAd.title}</h3>
                  <p className="text-white/90 text-xs">{currentAd.description}</p>
                </div>
                <div className="flex gap-1">
                  {ads.map((_, index) => (
                    <div
                      key={index}
                      className={`w-1 h-1 rounded-full transition-all ${
                        index === currentAdIndex ? "bg-white w-2" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
                <ChevronRight className="w-4 h-4 text-white/80 flex-shrink-0" />
              </div>
            </div>
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

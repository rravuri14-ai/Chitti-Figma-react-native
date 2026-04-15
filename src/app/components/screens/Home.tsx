import { Link } from "react-router";
import {
  Search,
  MapPin,
  Heart,
  Hospital,
  Flame,
  Calendar,
  Dumbbell,
  Stethoscope,
  Briefcase,
  Shirt,
  ChevronRight,
  Star,
  Store,
  SlidersHorizontal,
  Gift,
  Sofa,
  TrendingUp,
  Sparkles,
  Building2,
  LogIn,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useRef, useEffect, useState } from "react";
import logoImage from "figma:asset/8743f5b5064230abe49ac98bc30f5433dcb6c165.png";

const trendingCategories = [
  { id: "wedding", name: "Wedding", icon: Heart },
  { id: "fitness", name: "Fitness", icon: Dumbbell },
  { id: "event", name: "Event", icon: Calendar },
  { id: "medical", name: "Medical", icon: Stethoscope },
  { id: "health", name: "Health", icon: Hospital },
];

const normalCategories = [
  { id: "cremation", name: "Cremation", icon: Flame },
  { id: "offices", name: "Offices", icon: Briefcase },
  { id: "readymade", name: "Readymade", icon: Shirt },
  { id: "clothing", name: "Clothing", icon: Shirt },
  { id: "furniture", name: "Furniture", icon: Sofa },
];

const providers = [
  {
    id: 1,
    name: "Rajesh Plumbing",
    category: "Plumber",
    rating: 4.8,
    distance: "0.8 km",
  },
  {
    id: 2,
    name: "Kumar Electrical",
    category: "Electrician",
    rating: 4.9,
    distance: "1.2 km",
  },
  {
    id: 3,
    name: "Singh Carpentry",
    category: "Carpenter",
    rating: 4.7,
    distance: "0.5 km",
  },
];

const recognitions = [
  {
    id: 1,
    type: "Worker of the Week",
    icon: Store,
    name: "Rajesh Kumar",
    category: "Master Electrician",
    rating: 4.9,
    reviews: 248,
    period: "April 1-7, 2026",
    status: "available",
    offer: "20% off today only!",
  },
  {
    id: 2,
    type: "Business of the Week",
    icon: Building2,
    name: "Kumar Electronics",
    category: "Electronics Repair & Sales",
    rating: 4.8,
    reviews: 512,
    period: "April 1-7, 2026",
    status: "available",
    offer: "Free home visit for repairs",
  },
];

export function Home() {
  const trendingScrollRef = useRef<HTMLDivElement>(null);
  const normalScrollRef = useRef<HTMLDivElement>(null);
  const [currentRecognition, setCurrentRecognition] = useState(0);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRecognition((prev) => (prev + 1) % recognitions.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const trendingScroll = trendingScrollRef.current;
    if (!trendingScroll) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.15; // Medium speed for readability
    let lastTimestamp = 0;

    const animate = (timestamp: number) => {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }

      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      scrollPosition += (scrollSpeed * deltaTime) / 16;

      const halfWidth = trendingScroll.scrollWidth / 2;
      if (scrollPosition >= halfWidth) {
        scrollPosition = scrollPosition - halfWidth;
      }

      trendingScroll.scrollLeft = scrollPosition;
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  useEffect(() => {
    const normalScroll = normalScrollRef.current;
    if (!normalScroll) return;

    // Start from the end for right-to-left scroll
    const halfWidth = normalScroll.scrollWidth / 2;
    normalScroll.scrollLeft = halfWidth;

    let scrollPosition = halfWidth;
    const scrollSpeed = 0.15; // Medium speed for readability
    let lastTimestamp = 0;

    const animate = (timestamp: number) => {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }

      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      scrollPosition -= (scrollSpeed * deltaTime) / 16; // Negative for right-to-left

      if (scrollPosition <= 0) {
        scrollPosition = scrollPosition + halfWidth;
      }

      normalScroll.scrollLeft = scrollPosition;
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Compact Header */}
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-3 rounded-b-xl relative">
        <div className="flex items-center gap-2">
          <img
            src={logoImage}
            alt="Chitti"
            className="w-9 h-9 object-contain"
          />
          <div className="flex-1">
            <h1 className="text-base text-white font-bold">Chitti</h1>
            <div className="flex items-center gap-1 text-white/80 text-xs">
              <MapPin className="w-3 h-3" />
              <span>Jaipur, Rajasthan</span>
            </div>
          </div>

          {/* Login Dropdown */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowLoginDropdown(!showLoginDropdown)}
              className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-1.5 hover:bg-white/30 transition-colors"
            >
              <LogIn className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-semibold">Login</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white transition-transform ${showLoginDropdown ? "rotate-180" : ""}`}
              />
            </motion.button>

            <AnimatePresence>
              {showLoginDropdown && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLoginDropdown(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-50 min-w-[180px] border border-gray-100"
                  >
                    <Link
                      to="/super-admin-dashboard"
                      onClick={() => setShowLoginDropdown(false)}
                    >
                      <motion.div
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-3 hover:bg-[#0267ff]/5 transition-colors border-b border-gray-100"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-lg flex items-center justify-center">
                            <Star className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-[#002d79] font-semibold text-sm">
                            Super Admin
                          </span>
                        </div>
                      </motion.div>
                    </Link>

                    <Link
                      to="/franchise-dashboard"
                      onClick={() => setShowLoginDropdown(false)}
                    >
                      <motion.div
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-3 hover:bg-[#0267ff]/5 transition-colors border-b border-gray-100"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-lg flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-[#002d79] font-semibold text-sm">
                            Franchise
                          </span>
                        </div>
                      </motion.div>
                    </Link>

                    <Link
                      to="/affiliate-dashboard"
                      onClick={() => setShowLoginDropdown(false)}
                    >
                      <motion.div
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-3 hover:bg-[#0267ff]/5 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-[#002d79] font-semibold text-sm">
                            Affiliate
                          </span>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="pt-4">
        {/* Special Offer - 25% (Revenue Generator) */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-1 px-1">
            <span className="text-[10px] text-gray-400 font-medium">
              Sponsored
            </span>
          </div>
          <Link to="/offer/1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-br from-[#0267ff] via-[#0267ff] to-[#002d79] rounded-2xl p-4 mb-3 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-white/10 rounded-full -translate-y-14 translate-x-14" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-10 -translate-x-10" />

              <div className="relative z-10">
                <div className="flex items-start gap-3 mb-2.5">
                  <div className="w-14 h-14 bg-white/25 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Gift className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="inline-block bg-yellow-400 text-[#002d79] px-2.5 py-0.5 rounded-full text-xs font-bold mb-1.5">
                      LIMITED TIME
                    </div>
                    <h3 className="text-white font-bold text-lg mb-1">
                      Special Offer!
                    </h3>
                    <p className="text-white/90 text-sm">
                      Get 20% off on your first service booking
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-white/80 text-xs">
                    Valid till April 30, 2026
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white px-5 py-2.5 rounded-xl shadow-lg"
                  >
                    <span className="text-[#0267ff] font-bold text-sm">
                      Claim Now
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Search Bar with Filter */}
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                className="w-full pl-10 pr-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0267ff] focus:ring-2 focus:ring-[#0267ff]/20 transition-all placeholder:text-gray-400 shadow-sm"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 bg-white border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 hover:border-[#0267ff] transition-colors shadow-sm"
            >
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            </motion.button>
          </motion.div>
        </div>

        {/* Trending Categories */}
        <div className="mb-4">
          <div className="px-4 flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#0267ff]" />
            <h2 className="text-sm text-[#002d79] font-bold">
              Trending Categories
            </h2>
          </div>
          <div
            ref={trendingScrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {[
              ...trendingCategories,
              ...trendingCategories,
              ...trendingCategories,
            ].map((category, index) => (
              <Link key={`trending-${index}`} to="/categories">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.02,
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center gap-2 min-w-[68px] max-w-[68px]"
                >
                  <div className="w-[68px] h-[68px] bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                    <category.icon
                      className="w-9 h-9 text-white"
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-xs text-[#002d79] text-center leading-tight font-semibold">
                    {category.name}
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Normal Categories */}
        <div className="mb-4">
          <div className="px-4 flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#0267ff]" />
            <h2 className="text-sm text-[#002d79] font-bold">All Categories</h2>
            <Link
              to="/categories"
              className="ml-auto flex items-center gap-1 text-[#0267ff] font-medium text-xs"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div
            ref={normalScrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {[
              ...normalCategories,
              ...normalCategories,
              ...normalCategories,
            ].map((category, index) => (
              <Link key={`normal-${index}`} to="/categories">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.02,
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center gap-2 min-w-[68px] max-w-[68px]"
                >
                  <div className="w-[68px] h-[68px] bg-[#0267ff] rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                    <category.icon
                      className="w-9 h-9 text-white"
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-xs text-[#002d79] text-center leading-tight font-semibold">
                    {category.name}
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Promote Your Business Banner - Home Page Only */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-1 px-1">
          <span className="text-[10px] text-gray-400 font-medium">
            Sponsored
          </span>
        </div>
        <Link to="/business-promotion">
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#0267ff] to-[#002d79] rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-base mb-1">
                  Promote Your Business
                </h3>
                <p className="text-white/90 text-sm">
                  In-app ads to connect with locals
                </p>
              </div>
              <ChevronRight className="w-6 h-6 text-white/80 flex-shrink-0" />
            </div>
          </motion.div>
        </Link>
      </div>

      {/* Recognition of the Week - Compact */}
      <div className="px-4 pb-4 pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRecognition}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-2.5 border border-yellow-300 shadow-sm"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="w-3 h-3 text-white fill-white" />
              </div>
              <h3 className="text-[#002d79] font-bold text-xs">
                {recognitions[currentRecognition].type}
              </h3>
              <div className="ml-auto flex items-center gap-0.5">
                {recognitions.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1 h-1 rounded-full transition-all ${
                      index === currentRecognition
                        ? "w-2 bg-yellow-600"
                        : "bg-yellow-400"
                    }`}
                  />
                ))}
              </div>
            </div>

            <Link to="/provider/1">
              <motion.div
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-lg p-2 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-full flex items-center justify-center flex-shrink-0 relative">
                    {(() => {
                      const Icon = recognitions[currentRecognition].icon;
                      return <Icon className="w-5 h-5 text-white" />;
                    })()}
                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center border border-white">
                      <span className="text-[9px]">🏆</span>
                    </div>
                    {recognitions[currentRecognition].status ===
                      "available" && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-[#002d79] font-bold text-xs truncate">
                        {recognitions[currentRecognition].name}
                      </h4>
                      {recognitions[currentRecognition].status ===
                        "available" && (
                        <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full text-[10px] font-semibold flex-shrink-0">
                          Free
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className="flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-[10px] font-bold text-[#002d79]">
                          {recognitions[currentRecognition].rating}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-400">
                        ({recognitions[currentRecognition].reviews})
                      </span>
                      {recognitions[currentRecognition].offer && (
                        <span className="bg-[#0267ff] text-white px-1.5 py-0.5 rounded text-[9px] font-bold">
                          🎁 Offer
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="bg-[#0267ff] px-2.5 py-1 rounded-lg flex-shrink-0">
                    <span className="text-white font-semibold text-[10px]">
                      Book
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

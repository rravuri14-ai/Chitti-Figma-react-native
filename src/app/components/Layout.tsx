import { Outlet, useLocation, Link } from "react-router";
import { Home, Grid3x3, User, Heart, Zap, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const emergencyContacts = [
  { name: "Emergency Plumber", phone: "+91 98765 43210", gradient: "from-[#0267ff] to-[#002d79]" },
  { name: "Emergency Electrician", phone: "+91 98765 43211", gradient: "from-[#0267ff] to-[#002d79]" },
  { name: "Emergency Mechanic", phone: "+91 98765 43212", gradient: "from-[#0267ff] to-[#002d79]" },
  { name: "Emergency Locksmith", phone: "+91 98765 43213", gradient: "from-[#0267ff] to-[#002d79]" },
];

export function Layout() {
  const location = useLocation();
  const [showEmergency, setShowEmergency] = useState(false);

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/categories", icon: Grid3x3, label: "Categories" },
    { path: "/favourites", icon: Heart, label: "Favourites" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="h-screen flex flex-col bg-white max-w-md mx-auto relative">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Floating Emergency Button */}
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => setShowEmergency(true)}
        className="fixed bottom-20 right-6 w-14 h-14 bg-[#EF4444] rounded-full shadow-lg flex items-center justify-center z-50 border-3 border-white"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2.5 }}
        >
          <Zap className="w-6 h-6 text-white" fill="white" />
        </motion.div>
      </motion.button>

      {/* Emergency Modal */}
      <AnimatePresence>
        {showEmergency && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEmergency(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-2xl z-50 shadow-lg"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-[#EF4444] rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" fill="white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#002d79]">Emergency</h2>
                      <p className="text-xs text-gray-500">24/7 Quick Help</p>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setShowEmergency(false)}
                    className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </motion.button>
                </div>

                <div className="space-y-2.5 max-h-96 overflow-y-auto">
                  {emergencyContacts.map((contact, index) => (
                    <motion.a
                      key={contact.phone}
                      href={`tel:${contact.phone}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileTap={{ scale: 0.98 }}
                      className="block"
                    >
                      <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex items-center gap-3 shadow-sm">
                        <div className="w-12 h-12 bg-[#0267ff] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-[#002d79] font-semibold text-sm mb-0.5">{contact.name}</h3>
                          <p className="text-xs text-gray-500">{contact.phone}</p>
                        </div>
                        <div className="w-9 h-9 bg-[#0267ff] rounded-full flex items-center justify-center">
                          <Phone className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 z-40 shadow-lg">
        <div className="flex justify-around items-center px-2 pt-2 pb-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex-1 flex items-center justify-center"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center gap-1 py-1 px-2 relative"
                >
                  <motion.div
                    animate={{
                      y: isActive ? -2 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Icon
                      className={`w-6 h-6 transition-all duration-300 ${
                        isActive ? "text-[#0267ff]" : "text-gray-400"
                      }`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </motion.div>

                  <span
                    className={`text-[10px] font-medium transition-all duration-300 ${
                      isActive ? "text-[#0267ff]" : "text-gray-400"
                    }`}
                  >
                    {item.label}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#0267ff] rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

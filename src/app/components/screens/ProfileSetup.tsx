import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { User, MapPin, Camera, ArrowRight } from "lucide-react";

export function ProfileSetup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const handleContinue = () => {
    if (name && location) {
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col items-center justify-center px-6 py-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold mb-3 text-[#002d79]">
            Complete Your Profile
          </h1>
          <p className="text-gray-600 text-lg">
            Help us personalize your experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-[#0267ff] flex items-center justify-center shadow-sm">
                  <User className="w-11 h-11 text-white" />
                </div>
                <button className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#002d79] shadow-sm flex items-center justify-center border-3 border-white">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <div>
                <label className="text-sm text-gray-500 mb-2 block">
                  Your Name
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <User className="w-5 h-5 text-[#0267ff]" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#0267ff] focus:ring-2 focus:ring-[#0267ff]/10 transition-all text-[#002d79] placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500 mb-2 block">
                  Your Location
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <MapPin className="w-5 h-5 text-[#0267ff]" />
                  </div>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your city"
                    className="w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#0267ff] focus:ring-2 focus:ring-[#0267ff]/10 transition-all text-[#002d79] placeholder:text-gray-400"
                  />
                </div>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              disabled={!name || !location}
              className="w-full h-14 rounded-xl bg-[#0267ff] text-white font-semibold shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-8"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

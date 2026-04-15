import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { Phone, X, User, MapPin, Star, CheckCircle } from "lucide-react";

export function Call() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [calling, setCalling] = useState(false);

  // Get provider details from URL params (in real app, fetch from API)
  const providerName = searchParams.get("name") || "Provider";
  const providerPhone = searchParams.get("phone") || "+91 98765 43210";
  const providerCategory = searchParams.get("category") || "Service Provider";
  const providerRating = searchParams.get("rating") || "4.8";

  const handleCall = () => {
    setCalling(true);
    // In a real app, this would initiate the actual call
    window.location.href = `tel:${providerPhone}`;
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-6 py-8 text-center relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCancel}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <motion.div
            animate={calling ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 1, repeat: calling ? Infinity : 0 }}
            className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg"
          >
            <User className="w-12 h-12 text-[#0267ff]" />
          </motion.div>

          <h2 className="text-white text-2xl font-bold mb-1">{providerName}</h2>
          <p className="text-white/80 text-sm mb-2">{providerCategory}</p>

          <div className="flex items-center justify-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white/90 text-sm font-semibold">{providerRating}</span>
          </div>
        </div>

        {/* Call Confirmation */}
        <div className="p-6">
          <div className="bg-blue-50 border-2 border-blue-100 rounded-2xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#0267ff]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#0267ff]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#002d79] font-bold text-sm mb-1">
                  Calling {providerName}
                </h3>
                <p className="text-gray-600 text-xs mb-2">
                  You will be connected to this provider
                </p>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-semibold text-[#002d79]">
                    {providerPhone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Call Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleCall}
            disabled={calling}
            className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all mb-3 ${
              calling
                ? "bg-green-500"
                : "bg-gradient-to-r from-[#0267ff] to-[#002d79] hover:shadow-xl"
            }`}
          >
            {calling ? (
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>Calling...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </div>
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCancel}
            className="w-full py-4 rounded-2xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            Cancel
          </motion.button>

          {/* Info Note */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              By calling, you agree to share your contact details with the provider
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

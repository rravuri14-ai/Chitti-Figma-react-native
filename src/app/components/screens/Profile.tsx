import { User, MapPin, Mail, LogOut, Edit2, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import logoImage from "figma:asset/8743f5b5064230abe49ac98bc30f5433dcb6c165.png";
import { AdBanner } from "../AdBanner";
import { AvailabilityStatus } from "../AvailabilityStatus";
import { ProviderOfferManager } from "../ProviderOfferManager";

export function Profile() {
  const [availabilityStatus, setAvailabilityStatus] = useState<"available" | "busy" | "tomorrow" | "paused">("available");

  const user = {
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@example.com",
    location: "Jaipur, Rajasthan",
    isVerified: false, // Set to true if user has uploaded Aadhaar/ID proof
    profileComplete: false, // Set to true if all required data is filled
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-6 py-8 rounded-b-3xl">
        <h1 className="text-2xl text-white font-bold mb-6">Profile</h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/15 backdrop-blur-md rounded-2xl p-5"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm">
                <User className="w-10 h-10 text-[#0267ff]" />
              </div>
              {!user.isVerified && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
              )}
              {user.isVerified && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
              )}
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#0267ff] rounded-full flex items-center justify-center shadow-sm border-2 border-white">
                <Edit2 className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-lg text-white font-bold mb-0.5">{user.name}</h2>
              <p className="text-white/80 text-sm">{user.phone}</p>
              {!user.isVerified && (
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs bg-red-500/90 text-white px-2 py-0.5 rounded-full">Not Verified</span>
                </div>
              )}
              {user.isVerified && (
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs bg-green-500/90 text-white px-2 py-0.5 rounded-full">Verified</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-white/20">
            <div className="flex items-center gap-2 text-white/80">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{user.location}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <AdBanner />

      <div className="px-6 py-4">
        {!user.isVerified && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-red-900 font-bold text-sm mb-1">Complete Your Profile</h3>
                <p className="text-xs text-red-700 mb-2">
                  Upload your ID proof (Aadhaar/PAN/License) to get verified and build customer trust!
                </p>
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-semibold">
                  Complete Profile
                </button>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <AvailabilityStatus
            currentStatus={availabilityStatus}
            onStatusChange={setAvailabilityStatus}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-4"
        >
          <ProviderOfferManager />
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 hover:bg-red-50 transition-colors shadow-sm"
        >
          <div className="w-11 h-11 bg-[#EF4444]/10 rounded-xl flex items-center justify-center">
            <LogOut className="w-5 h-5 text-[#EF4444]" />
          </div>
          <span className="flex-1 text-left text-[#EF4444] font-semibold">Logout</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-col items-center"
        >
          <img src={logoImage} alt="Chitti Logo" className="w-14 h-14 object-contain mb-2" />
          <p className="text-xs text-gray-400">Chitti App v1.0.0</p>
          <p className="text-sm text-gray-500">Your Town. In Your Pocket.</p>
        </motion.div>
      </div>
    </div>
  );
}

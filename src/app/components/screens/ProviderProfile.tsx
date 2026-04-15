import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, Star, MapPin, Phone, MessageCircle, Clock, Award, ChevronRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { AdBanner } from "../AdBanner";

export function ProviderProfile() {
  const { providerId } = useParams();
  const navigate = useNavigate();

  const provider = {
    id: providerId,
    name: "Rajesh Plumbing Works",
    category: "Plumber",
    rating: 4.8,
    reviews: 124,
    distance: "0.8 km",
    address: "Shop 12, Gandhi Nagar Market, Jaipur - 302015",
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    verified: true,
    experience: "12 years",
    images: [1, 2, 3, 4],
  };

  const offers = [
    "20% off on first service",
    "Free inspection for new customers",
    "Emergency service available 24/7",
  ];

  const services = [
    "Pipe Repair & Replacement",
    "Bathroom Fitting",
    "Water Tank Installation",
    "Drainage Cleaning",
    "Leak Detection",
    "Tap & Faucet Repair",
  ];

  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="relative">
        <div className="h-56 bg-gradient-to-br from-[#0267ff] to-[#002d79] flex items-center justify-center">
          <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-md">
            <Phone className="w-12 h-12 text-[#0267ff]" />
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-[#002d79]" />
        </motion.button>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl text-white font-bold">{provider.name}</h1>
            {provider.verified && (
              <div className="bg-[#10B981] p-1 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          <p className="text-white/80">{provider.category}</p>
        </div>
      </div>

      <div className="px-6 -mt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 mb-4"
        >
          <div className="flex items-center gap-6 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <Star className="w-5 h-5 text-[#0267ff] fill-[#0267ff]" />
                <span className="text-2xl font-bold text-[#002d79]">{provider.rating}</span>
              </div>
              <span className="text-xs text-gray-500">{provider.reviews} reviews</span>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <Clock className="w-4 h-4 text-[#0267ff]" />
                <span className="text-lg font-semibold text-[#002d79]">{provider.experience}</span>
              </div>
              <span className="text-xs text-gray-500">Experience</span>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div className="text-center flex-1">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <MapPin className="w-4 h-4 text-[#0267ff]" />
                <span className="text-lg font-semibold text-[#002d79]">{provider.distance}</span>
              </div>
              <span className="text-xs text-gray-500">Distance</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link to={`/call?name=${encodeURIComponent(provider.name)}&phone=${encodeURIComponent(provider.phone)}&category=${encodeURIComponent(provider.category)}&rating=${provider.rating}`}>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#0267ff] text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </motion.button>
            </Link>

            <a href={`https://wa.me/${provider.whatsapp.replace(/[^0-9]/g, '')}`}>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#10B981] text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>

      <AdBanner />

      <div className="px-6">
        {offers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#0267ff] rounded-2xl p-5 mb-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-white" />
              <h2 className="text-white font-bold">Special Offers</h2>
            </div>
            <div className="space-y-2">
              {offers.map((offer, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5" />
                  <p className="text-white/90 text-sm flex-1">{offer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4"
        >
          <h2 className="text-[#002d79] font-bold mb-3">Location</h2>
          <div className="flex items-start gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#0267ff] flex-shrink-0 mt-0.5" />
            <p className="text-gray-600 text-sm">{provider.address}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#0267ff]/10 text-[#0267ff] py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium text-sm"
          >
            <MapPin className="w-4 h-4" />
            <span>View on Map</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <h2 className="text-[#002d79] font-bold mb-3">Services Offered</h2>
          <div className="space-y-0">
            {services.map((service, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <span className="text-gray-700 text-sm">{service}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

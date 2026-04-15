import { motion } from "motion/react";
import { Gift, Star, ChevronRight } from "lucide-react";
import { Link } from "react-router";

const inlineAds = [
  {
    id: 1,
    title: "Special Offer - 30% Off!",
    description: "Premium Service Package",
    rating: "4.9",
    reviews: "500+ bookings",
    distance: "Available Now",
    link: "/offer/1",
  },
  {
    id: 2,
    title: "New Customer Deal",
    description: "First Service Free Trial",
    rating: "4.8",
    reviews: "300+ happy customers",
    distance: "Limited Time",
    link: "/offer/2",
  },
  {
    id: 3,
    title: "Weekend Special",
    description: "50% Off on All Services",
    rating: "4.9",
    reviews: "1000+ bookings",
    distance: "This Weekend",
    link: "/offer/3",
  },
];

interface InlineAdProps {
  index: number;
}

export function InlineAd({ index }: InlineAdProps) {
  const ad = inlineAds[index % inlineAds.length];

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] text-gray-400 font-medium">Sponsored</span>
      </div>
      <Link to={ad.link}>
        <motion.div whileTap={{ scale: 0.98 }}>
          <div className="flex gap-3">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-lg flex items-center justify-center flex-shrink-0 relative">
              <Gift className="w-8 h-8 text-white" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-xs">🎁</span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-[#002d79] font-semibold">{ad.title}</h3>
                <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
              </div>

              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <div className="flex items-center gap-1 bg-[#0267ff]/10 px-2 py-0.5 rounded-md">
                  <Star className="w-3.5 h-3.5 text-[#0267ff] fill-[#0267ff]" />
                  <span className="text-sm font-semibold text-[#002d79]">{ad.rating}</span>
                </div>
                <span className="text-xs text-gray-400">{ad.reviews}</span>
                <div className="flex items-center gap-0.5 bg-green-100 text-green-700 px-1.5 py-0.5 rounded-md">
                  <span className="text-xs font-semibold">Special Offer</span>
                </div>
              </div>

              <p className="text-xs text-gray-600 mb-1">{ad.description}</p>
              <span className="text-xs text-[#0267ff] font-medium">{ad.distance}</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}

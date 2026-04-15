import { Link, useParams } from "react-router";
import { ArrowLeft, Star, MapPin, Phone, ChevronRight, CheckCircle2, SlidersHorizontal, Crown, Gift } from "lucide-react";
import { motion } from "motion/react";
import React, { useState, useEffect, useRef } from "react";
import { AdBanner } from "../AdBanner";
import { AvailabilityStatus } from "../AvailabilityStatus";
import { InlineAd } from "../InlineAd";

const premiumProviders = [
  {
    id: 101,
    name: "Premium Diagnostic Center",
    category: "Diagnostic",
    rating: 4.9,
    reviews: 340,
    distance: "0.3 km",
    address: "Raja Park, Jaipur",
    verified: true,
    isPremium: true,
  },
  {
    id: 102,
    name: "Elite Health Lab",
    category: "Diagnostic",
    rating: 4.9,
    reviews: 289,
    distance: "0.5 km",
    address: "MI Road, Jaipur",
    verified: true,
    isPremium: true,
  },
  {
    id: 103,
    name: "Star Diagnostics",
    category: "Diagnostic",
    rating: 4.8,
    reviews: 245,
    distance: "0.7 km",
    address: "Vaishali Nagar, Jaipur",
    verified: true,
    isPremium: true,
  },
  {
    id: 104,
    name: "Care Plus Center",
    category: "Diagnostic",
    rating: 4.8,
    reviews: 198,
    distance: "0.9 km",
    address: "Mansarovar, Jaipur",
    verified: true,
    isPremium: true,
  },
  {
    id: 105,
    name: "Max Diagnostic Hub",
    category: "Diagnostic",
    rating: 4.9,
    reviews: 312,
    distance: "1.1 km",
    address: "Malviya Nagar, Jaipur",
    verified: true,
    isPremium: true,
  },
];

const providers = [
  {
    id: 1,
    name: "Rajesh Plumbing Works",
    category: "Plumber",
    rating: 4.8,
    reviews: 124,
    distance: "0.8 km",
    address: "Gandhi Nagar, Jaipur",
    verified: true,
    location: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
    status: "available",
    offer: "15% off for new customers",
  },
  {
    id: 2,
    name: "Kumar Service Center",
    category: "Plumber",
    rating: 4.6,
    reviews: 89,
    distance: "1.2 km",
    address: "Malviya Nagar, Jaipur",
    verified: true,
    location: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
    status: "busy",
    offer: null,
  },
  {
    id: 3,
    name: "Singh Plumbing",
    category: "Plumber",
    rating: 4.9,
    reviews: 156,
    distance: "0.5 km",
    address: "Vaishali Nagar, Jaipur",
    verified: true,
    location: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
  },
  {
    id: 4,
    name: "Gupta Repairs",
    category: "Plumber",
    rating: 4.5,
    reviews: 67,
    distance: "2.1 km",
    address: "Mansarovar, Jaipur",
    verified: false,
    location: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
  },
  {
    id: 5,
    name: "Modern Plumbing",
    category: "Plumber",
    rating: 4.7,
    reviews: 98,
    distance: "1.8 km",
    address: "C-Scheme, Jaipur",
    verified: true,
    location: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
  },
];

const subcategoryNames: Record<string, string> = {
  // Health
  "govt-hospitals": "Govt Hospitals",
  "private-hospitals": "Private Hospitals",
  "ayurveda": "Ayurveda Hospitals",
  "homeo": "Homeo Hospitals",
  "diagnostic": "Diagnostic Centers",
  "pharmacy": "Pharmacies",
  // Wedding
  "wedding-halls": "Wedding Halls",
  "catering": "Catering Services",
  "decoration": "Decoration",
  "photography": "Photography & Videography",
  "makeup": "Makeup Artists",
  "mehandi": "Mehandi Artists",
  // Add more as needed
};

export function ProviderList() {
  const { categoryId, subcategoryId } = useParams();
  const subcategoryName = subcategoryNames[subcategoryId || ""] || subcategoryId;
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    location: "",
    district: "",
    state: "",
    minRating: "0",
    sortBy: "distance"
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll premium carousel
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollInterval = setInterval(() => {
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollContainer.scrollBy({ left: scrollContainer.clientWidth, behavior: 'smooth' });
      }
    }, 3000);

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <Link to="/categories">
            <motion.div
              whileTap={{ scale: 0.96 }}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.div>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl text-white font-bold">{subcategoryName}</h1>
            <p className="text-white/80 text-sm">{providers.length} nearby</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(!showFilters)}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white/15 backdrop-blur-md rounded-xl p-3 mt-3 space-y-2"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="px-3 py-2 rounded-lg text-sm focus:outline-none"
              />
              <input
                type="text"
                placeholder="District"
                value={filters.district}
                onChange={(e) => setFilters({ ...filters, district: e.target.value })}
                className="px-3 py-2 rounded-lg text-sm focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="State"
                value={filters.state}
                onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                className="px-3 py-2 rounded-lg text-sm focus:outline-none"
              />
              <select
                value={filters.minRating}
                onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                className="px-3 py-2 rounded-lg text-sm focus:outline-none"
              >
                <option value="0">All Ratings</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
              </select>
            </div>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="w-full px-3 py-2 rounded-lg text-sm focus:outline-none"
            >
              <option value="distance">Sort by Distance</option>
              <option value="rating">Sort by Rating</option>
              <option value="reviews">Sort by Reviews</option>
            </select>
          </motion.div>
        )}
      </div>

      <AdBanner />

      {/* Premium Profiles Section */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
            <Crown className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-[#002d79] font-bold">Premium Listings</h2>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {premiumProviders.map((provider, index) => (
            <Link key={provider.id} to={`/provider/${provider.id}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-3 shadow-sm border-2 border-yellow-200 min-w-[280px] snap-start"
              >
                <div className="flex gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center flex-shrink-0 relative">
                    <Phone className="w-7 h-7 text-white" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Crown className="w-3 h-3 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#002d79] font-bold text-sm mb-0.5">{provider.name}</h3>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="flex items-center gap-0.5 bg-yellow-100 px-1.5 py-0.5 rounded">
                        <Star className="w-3 h-3 text-yellow-600 fill-yellow-600" />
                        <span className="text-xs font-bold text-yellow-700">{provider.rating}</span>
                      </div>
                      <span className="text-xs text-gray-500">({provider.reviews})</span>
                      {provider.verified && (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{provider.address}</span>
                    </div>
                    <span className="text-xs text-yellow-700 font-medium">{provider.distance} away</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* All Providers */}
      <div className="px-4 pb-6">
        <h2 className="text-[#002d79] font-bold mb-3">All Providers</h2>
        <div className="space-y-3">
          {providers.map((provider, index) => (
            <React.Fragment key={provider.id}>
              <Link to={`/provider/${provider.id}`}>
                <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                {/* Provider Offer Badge */}
                {provider.offer && (
                  <div className="mb-2 bg-gradient-to-r from-[#0267ff] to-[#002d79] px-3 py-1.5 rounded-lg inline-block">
                    <span className="text-white font-bold text-xs">
                      <Gift className="w-3 h-3 inline mr-1" />
                      {provider.offer}
                    </span>
                  </div>
                )}

                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-[#0267ff] rounded-lg flex items-center justify-center flex-shrink-0 relative">
                    <Phone className="w-8 h-8 text-white" />
                    {/* Availability Status Dot */}
                    {provider.status === "available" && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                    )}
                    {provider.status === "busy" && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
                    )}
                    {provider.status === "tomorrow" && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-yellow-500 rounded-full border-2 border-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-[#002d79] font-semibold">{provider.name}</h3>
                        {provider.status && (
                          <AvailabilityStatus currentStatus={provider.status} compact={true} />
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    </div>

                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <div className="flex items-center gap-1 bg-[#0267ff]/10 px-2 py-0.5 rounded-md">
                        <Star className="w-3.5 h-3.5 text-[#0267ff] fill-[#0267ff]" />
                        <span className="text-sm font-semibold text-[#002d79]">{provider.rating}</span>
                      </div>
                      <span className="text-xs text-gray-400">({provider.reviews} reviews)</span>
                      {provider.verified && (
                        <div className="flex items-center gap-0.5 bg-[#10B981]/10 text-[#10B981] px-1.5 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3 h-3" />
                          <span className="text-xs">Verified</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-xs">{provider.address}</span>
                    </div>

                    <span className="text-xs text-[#0267ff] font-medium">{provider.distance} away</span>
                  </div>
                </div>
                </motion.div>
              </Link>

              {/* Insert ad after every 3 providers */}
              {(index + 1) % 3 === 0 && index !== providers.length - 1 && (
                <InlineAd index={Math.floor(index / 3)} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

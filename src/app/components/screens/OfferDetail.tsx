import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Phone, MapPin, Navigation, Star, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function OfferDetail() {
  const { offerId } = useParams();
  const navigate = useNavigate();

  const offer = {
    id: offerId,
    title: "20% Off on First Service",
    description: "Get 20% discount on your first plumbing service. Valid for new customers only.",
    validUntil: "Valid till April 30, 2026",
    terms: [
      "Valid for new customers only",
      "Cannot be combined with other offers",
      "Service must be booked within 7 days",
      "Minimum service charge ₹500 applies"
    ],
    shopName: "Kumar Plumbing Services",
    shopRating: 4.8,
    shopExperience: "12 years",
    shopDistance: "2.5 km away",
    phone: "+91 98765 43210",
    address: "Shop 45, Main Market, Sector 12, Jaipur",
    reviews: [
      { name: "Amit Singh", rating: 5, comment: "Excellent service! Very professional and quick.", time: "2 days ago" },
      { name: "Priya Sharma", rating: 4, comment: "Good work, arrived on time. Pricing is fair.", time: "1 week ago" },
      { name: "Rajesh Kumar", rating: 5, comment: "Highly recommend! Fixed my issue perfectly.", time: "2 weeks ago" }
    ]
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2">
          <ArrowLeft className="w-5 h-5 text-[#002d79]" />
          <span className="text-[#002d79] font-semibold">Back</span>
        </button>
      </div>

      {/* Offer Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#0267ff] to-[#002d79] mx-4 mt-4 rounded-2xl p-6 shadow-md"
      >
        <div className="text-white">
          <h1 className="text-2xl font-bold mb-2">{offer.title}</h1>
          <p className="text-white/90 mb-4">{offer.description}</p>
          <div className="flex items-center gap-2 text-sm text-white/80">
            <Clock className="w-4 h-4" />
            <span>{offer.validUntil}</span>
          </div>
        </div>
      </motion.div>

      {/* Claim Button */}
      <div className="px-4 mt-4">
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white border-2 border-[#0267ff] text-[#0267ff] rounded-xl py-3.5 font-bold shadow-sm"
        >
          Claim Offer Now
        </motion.button>
      </div>

      {/* Terms & Conditions */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold text-[#002d79] mb-3">Terms & Conditions</h2>
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
          {offer.terms.map((term, index) => (
            <div key={index} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0267ff] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-600">{term}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shop Details */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold text-[#002d79] mb-3">Shop Details</h2>
        <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
          <h3 className="text-[#002d79] font-bold mb-3">{offer.shopName}</h3>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-[#0267ff] fill-[#0267ff]" />
              <span className="font-medium text-[#002d79]">{offer.shopRating}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-500">{offer.shopExperience} experience</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{offer.shopDistance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold text-[#002d79] mb-3">Contact</h2>
        <div className="space-y-2.5">
          <a href={`tel:${offer.phone}`}>
            <motion.div
              whileTap={{ scale: 0.98 }}
              className="bg-[#0267ff] rounded-xl p-4 flex items-center gap-3 shadow-sm"
            >
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white/80 text-xs mb-0.5">Call Now</p>
                <p className="text-white font-semibold">{offer.phone}</p>
              </div>
            </motion.div>
          </a>
        </div>
      </div>

      {/* Direction */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold text-[#002d79] mb-3">Direction</h2>
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3 shadow-sm"
        >
          <div className="w-10 h-10 bg-[#0267ff]/10 rounded-lg flex items-center justify-center">
            <Navigation className="w-5 h-5 text-[#0267ff]" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs text-gray-500 mb-0.5">Get Directions</p>
            <p className="text-sm text-[#002d79] font-medium">{offer.address}</p>
          </div>
        </motion.button>
      </div>

      {/* Reviews */}
      <div className="px-4 mt-6 mb-6">
        <h2 className="text-lg font-bold text-[#002d79] mb-3">Shop Reviews</h2>
        <div className="space-y-3">
          {offer.reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-[#002d79] font-semibold text-sm">{review.name}</h4>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating ? "text-[#0267ff] fill-[#0267ff]" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-gray-400">{review.time}</span>
              </div>
              <p className="text-sm text-gray-600">{review.comment}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

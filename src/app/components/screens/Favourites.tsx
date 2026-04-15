import { Link } from "react-router";
import { Heart, Star, MapPin, Phone, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { AdBanner } from "../AdBanner";

const initialFavourites = [
  {
    id: 1,
    name: "Rajesh Plumbing Works",
    category: "Plumber",
    rating: 4.8,
    distance: "0.8 km",
    address: "Gandhi Nagar, Jaipur",
  },
  {
    id: 2,
    name: "Kumar Electrical",
    category: "Electrician",
    rating: 4.9,
    distance: "1.2 km",
    address: "Malviya Nagar, Jaipur",
  },
  {
    id: 3,
    name: "Singh Carpentry",
    category: "Carpenter",
    rating: 4.7,
    distance: "0.5 km",
    address: "Vaishali Nagar, Jaipur",
  },
];

export function Favourites() {
  const [favourites, setFavourites] = useState(initialFavourites);

  const removeFavourite = (id: number) => {
    setFavourites(favourites.filter((fav) => fav.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-6 py-8 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" fill="white" />
          </div>
          <h1 className="text-2xl text-white font-bold">Favourites</h1>
        </div>
        <p className="text-white/80">Your saved providers</p>
      </div>

      <AdBanner />

      <div className="px-6 py-4">
        {favourites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-[#0267ff] rounded-full mx-auto mb-4 flex items-center justify-center shadow-sm">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[#002d79] mb-2">No Favourites Yet</h3>
            <p className="text-gray-500 text-sm mb-6">Start adding your favorite providers</p>
            <Link to="/categories">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="bg-[#0267ff] text-white px-6 py-2.5 rounded-xl font-semibold shadow-sm"
              >
                Browse Categories
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {favourites.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <Link to={`/provider/${provider.id}`}>
                  <div className="flex gap-3 mb-3">
                    <div className="w-14 h-14 bg-[#0267ff] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[#002d79] font-semibold mb-0.5">
                        {provider.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-1.5">{provider.category}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#0267ff] fill-[#0267ff]" />
                          <span className="text-sm font-semibold text-[#002d79]">
                            {provider.rating}
                          </span>
                        </div>
                        <span className="text-sm text-gray-400">• {provider.distance}</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-xs">{provider.address}</span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => removeFavourite(provider.id)}
                  className="w-full bg-red-50 text-red-500 py-2 rounded-lg flex items-center justify-center gap-2 font-medium text-sm"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove from Favourites</span>
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

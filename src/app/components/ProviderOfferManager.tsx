import { useState } from "react";
import { motion } from "motion/react";
import { Gift, Plus, X } from "lucide-react";

interface Offer {
  id: number;
  text: string;
  active: boolean;
}

export function ProviderOfferManager() {
  const [offers, setOffers] = useState<Offer[]>([
    { id: 1, text: "20% off today only!", active: true },
  ]);
  const [newOffer, setNewOffer] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const addOffer = () => {
    if (newOffer.trim()) {
      setOffers([
        ...offers,
        { id: Date.now(), text: newOffer, active: true },
      ]);
      setNewOffer("");
      setShowAddForm(false);
    }
  };

  const removeOffer = (id: number) => {
    setOffers(offers.filter(o => o.id !== id));
  };

  const toggleOffer = (id: number) => {
    setOffers(offers.map(o =>
      o.id === id ? { ...o, active: !o.active } : o
    ));
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Gift className="w-5 h-5 text-[#0267ff]" />
          <h3 className="text-[#002d79] font-bold text-sm">Special Offers</h3>
        </div>
        {!showAddForm && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(true)}
            className="bg-[#0267ff] text-white px-3 py-1.5 rounded-lg flex items-center gap-1 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Offer
          </motion.button>
        )}
      </div>

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-3 bg-blue-50 rounded-lg p-3 border border-blue-200"
        >
          <label className="block text-xs font-semibold text-[#002d79] mb-2">
            Create New Offer
          </label>
          <input
            type="text"
            value={newOffer}
            onChange={(e) => setNewOffer(e.target.value)}
            placeholder="e.g., 15% off for first-time customers"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-2 focus:outline-none focus:border-[#0267ff]"
            maxLength={60}
          />
          <div className="flex gap-2">
            <button
              onClick={addOffer}
              className="flex-1 bg-[#0267ff] text-white py-2 rounded-lg text-xs font-semibold"
            >
              Add Offer
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewOffer("");
              }}
              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg text-xs font-semibold"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {offers.length === 0 ? (
        <div className="text-center py-6 text-gray-400 text-xs">
          <Gift className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No active offers. Add one to attract more customers!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {offers.map((offer) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 ${
                offer.active
                  ? "bg-gradient-to-r from-blue-50 to-purple-50 border-[#0267ff]"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-[#002d79]">
                    🎁 {offer.text}
                  </span>
                  {offer.active && (
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-bold">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  {offer.active ? "Visible on your profile" : "Paused"}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleOffer(offer.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    offer.active
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {offer.active ? "Pause" : "Activate"}
                </button>
                <button
                  onClick={() => removeOffer(offer.id)}
                  className="w-7 h-7 bg-red-100 text-red-600 rounded-lg flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
        <p className="text-xs text-yellow-800">
          <strong>Tip:</strong> Active offers are highlighted on your profile and in search results to attract more customers!
        </p>
      </div>
    </div>
  );
}

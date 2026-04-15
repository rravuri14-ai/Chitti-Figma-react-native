import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Megaphone, Upload, Building2, MapPin, Calendar } from "lucide-react";
import { motion } from "motion/react";

export function BusinessPromotion() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    businessType: "",
    description: "",
    adDuration: "1",
    targetArea: "",
    businessLogo: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Business promotion request submitted! HQ will review and assign to your local franchise/affiliate. Weekly payment settlements will be arranged.");
    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white font-bold">Promote Your Business</h1>
              <p className="text-white/80 text-xs">Connect with local customers</p>
            </div>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 mt-3">
          <p className="text-white text-xs leading-relaxed">
            Advertise your business through Chitti app and reach thousands of local customers. Weekly payment settlements available.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-5 space-y-4">
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Business Details
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business Name *</label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Your business name"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Owner Name *</label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Business owner name"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  placeholder="Contact number"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  placeholder="Email address"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business Type *</label>
              <select
                required
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
              >
                <option value="">Select business type</option>
                <option value="retail">Retail Shop</option>
                <option value="restaurant">Restaurant/Cafe</option>
                <option value="service">Service Provider</option>
                <option value="healthcare">Healthcare</option>
                <option value="education">Education</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff] min-h-20"
                placeholder="Describe your business and what you offer"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location & Coverage
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business Address *</label>
              <textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff] min-h-16"
                placeholder="Complete business address"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">City *</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="City name"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Target Area (Optional)</label>
              <input
                type="text"
                value={formData.targetArea}
                onChange={(e) => setFormData({ ...formData, targetArea: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Specific areas to target"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Advertisement Duration
          </h2>

          <div>
            <label className="text-sm text-gray-600 mb-2 block">Duration *</label>
            <div className="grid grid-cols-4 gap-2">
              {["1", "3", "6", "12"].map((months) => (
                <button
                  key={months}
                  type="button"
                  onClick={() => setFormData({ ...formData, adDuration: months })}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    formData.adDuration === months
                      ? "bg-[#0267ff] text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {months} {months === "1" ? "month" : "months"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Business Logo/Image</label>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Upload business logo or image</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, businessLogo: e.target.files?.[0] || null })}
              className="text-sm"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <h3 className="text-[#002d79] font-bold text-sm mb-2">ℹ️ Verification Note</h3>
          <p className="text-xs text-gray-600">
            Aadhaar is not mandatory for business promotion. However, uploading Aadhaar will mark your profile as "Verified" and increase customer trust.
          </p>
        </div>

        <div className="bg-gradient-to-r from-[#0267ff]/10 to-[#002d79]/10 rounded-xl p-4 border border-[#0267ff]/20">
          <h3 className="text-[#002d79] font-bold text-sm mb-2">💰 Payment Details</h3>
          <p className="text-xs text-gray-600">
            Weekly payment settlements through secure payment gateway. HQ will assign to your local franchise/affiliate for processing.
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-gradient-to-r from-[#0267ff] to-[#002d79] text-white py-3.5 rounded-xl font-bold shadow-sm"
        >
          Submit Promotion Request
        </motion.button>

        <p className="text-xs text-gray-500 text-center">
          Your request will be sent to HQ and transferred to your area's franchise/affiliate for approval.
        </p>
      </form>
    </div>
  );
}

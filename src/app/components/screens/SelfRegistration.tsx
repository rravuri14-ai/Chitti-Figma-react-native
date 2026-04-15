import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Store, Upload, User, MapPin, Briefcase } from "lucide-react";
import { motion } from "motion/react";

export function SelfRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    registrationType: "shop",
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    category: "",
    subcategory: "",
    description: "",
    experience: "",
    serviceArea: "",
    photos: [] as File[],
    idProof: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to payment gateway
    navigate("/payment", { state: { type: "self-registration", amount: 999, formData } });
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
              <Store className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white font-bold">Register on Chitti</h1>
              <p className="text-white/80 text-xs">List your business/service</p>
            </div>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 mt-3">
          <p className="text-white text-xs leading-relaxed">
            Register your shop, business, or service on Chitti. Get verified by franchise and HQ. Start receiving customer inquiries!
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-5 space-y-4">
        <div>
          <h2 className="text-[#002d79] font-bold mb-3">Registration Type *</h2>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "shop", label: "Shop/Store" },
              { value: "service", label: "Service" },
              { value: "work", label: "Work/Labor" },
            ].map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, registrationType: type.value })}
                className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                  formData.registrationType === type.value
                    ? "bg-[#0267ff] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Business Information
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business/Service Name *</label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Your business or service name"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Category *</label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
              >
                <option value="">Select category</option>
                <option value="health">Health</option>
                <option value="wedding">Wedding</option>
                <option value="medical">Medical</option>
                <option value="fitness">Fitness</option>
                <option value="event">Event</option>
                <option value="offices">Offices</option>
                <option value="readymade">Readymade Dresses</option>
                <option value="clothing">Clothing</option>
                <option value="furniture">Furniture</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Subcategory *</label>
              <input
                type="text"
                required
                value={formData.subcategory}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="e.g., Diagnostic Center, Catering, etc."
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff] min-h-20"
                placeholder="Describe your services, products, or work"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Years of Experience</label>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Years in business"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <User className="w-4 h-4" />
            Contact Information
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Owner/Contact Person Name *</label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Your name"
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
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Complete Address *</label>
              <textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff] min-h-16"
                placeholder="Shop/business address"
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
              <label className="text-sm text-gray-600 mb-1 block">Service Area (Optional)</label>
              <input
                type="text"
                value={formData.serviceArea}
                onChange={(e) => setFormData({ ...formData, serviceArea: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Areas you serve"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[#002d79] font-bold mb-3">Photos & Documents</h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Business Photos</label>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Upload shop/work photos (up to 5)</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    setFormData({ ...formData, photos: files.slice(0, 5) });
                  }}
                  className="text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">ID Proof (Aadhaar/PAN/License) - Optional</label>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Upload ID proof for verification</p>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={(e) => setFormData({ ...formData, idProof: e.target.files?.[0] || null })}
                  className="text-sm"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                💡 Uploading ID proof marks your profile as "Verified" and builds customer trust
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <h3 className="text-[#002d79] font-bold text-sm mb-2">✅ Verification Status</h3>
          <p className="text-xs text-gray-600 mb-2">
            • <strong>With ID Proof:</strong> Your profile will show a green "Verified" badge
          </p>
          <p className="text-xs text-gray-600">
            • <strong>Without ID Proof:</strong> Profile will be listed but marked as "Not Verified"
          </p>
        </div>

        <div className="bg-gradient-to-r from-[#0267ff]/10 to-[#002d79]/10 rounded-xl p-4 border border-[#0267ff]/20">
          <h3 className="text-[#002d79] font-bold text-sm mb-2">📋 Approval Process</h3>
          <div className="space-y-1 text-xs text-gray-600">
            <p>1. Submit registration & complete payment</p>
            <p>2. Franchise reviews and approves</p>
            <p>3. HQ verifies and gives final approval</p>
            <p>4. Your listing goes live on Chitti app!</p>
          </div>
        </div>

        <div className="bg-[#0267ff]/10 rounded-xl p-4 border border-[#0267ff]/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Registration Fee</p>
              <p className="text-2xl font-bold text-[#0267ff]">₹999</p>
            </div>
            <p className="text-xs text-gray-500">One-time payment</p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-gradient-to-r from-[#0267ff] to-[#002d79] text-white py-3.5 rounded-xl font-bold shadow-sm"
        >
          Proceed to Payment
        </motion.button>

        <p className="text-xs text-gray-500 text-center">
          After payment, your application will be sent to franchise for approval, then to HQ for final verification.
        </p>
      </form>
    </div>
  );
}

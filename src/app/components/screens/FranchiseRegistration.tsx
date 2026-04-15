import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Award, Upload, User, CreditCard, MapPin, Share2 } from "lucide-react";
import { motion } from "motion/react";

export function FranchiseRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    age: "",
    address: "",
    idType: "aadhaar",
    idNumber: "",
    phone: "",
    email: "",
    referenceName: "",
    referencePhone: "",
    referenceIdNumber: "",
    photo: null as File | null,
    franchiseCity: "",
    franchiseArea: "",
    franchiseRadius: "20",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Franchise application submitted successfully! HQ will contact you soon for verification and area allocation.");
    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="bg-gradient-to-br from-[#002d79] to-[#0267ff] px-4 py-5 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white font-bold">Franchise Partner</h1>
              <p className="text-white/80 text-xs">Get 20-30 km dedicated area</p>
            </div>
          </div>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 mt-3">
          <p className="text-white text-xs leading-relaxed">
            Get full rights to onboard users, service providers, and businesses in your area. Earn major part of all transactions in your zone!
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-5 space-y-4">
        {/* Personal Information */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <User className="w-4 h-4" />
            Personal Information
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Age *</label>
                <input
                  type="number"
                  required
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  placeholder="Age"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Complete Address *</label>
              <textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff] min-h-20"
                placeholder="House No, Street, Area, City, State, PIN"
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
                  placeholder="Mobile number"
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

        {/* Franchise Area Selection */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Franchise Area Preference
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Preferred City *</label>
              <input
                type="text"
                required
                value={formData.franchiseCity}
                onChange={(e) => setFormData({ ...formData, franchiseCity: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="City name"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Specific Area/Locality *</label>
              <input
                type="text"
                required
                value={formData.franchiseArea}
                onChange={(e) => setFormData({ ...formData, franchiseArea: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Area, locality or zone"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-2 block">Coverage Radius *</label>
              <div className="grid grid-cols-3 gap-2">
                {["20", "25", "30"].map((radius) => (
                  <button
                    key={radius}
                    type="button"
                    onClick={() => setFormData({ ...formData, franchiseRadius: radius })}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      formData.franchiseRadius === radius
                        ? "bg-[#0267ff] text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {radius} km
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ID Proof */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            ID Proof
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">ID Type *</label>
              <div className="grid grid-cols-3 gap-2">
                {["aadhaar", "pan", "driving"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, idType: type })}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      formData.idType === type
                        ? "bg-[#0267ff] text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {type === "aadhaar" ? "Aadhaar" : type === "pan" ? "PAN" : "DL"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">ID Number *</label>
              <input
                type="text"
                required
                value={formData.idNumber}
                onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder={`Enter ${formData.idType} number`}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Upload Photo *</label>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Upload your photo</p>
                <input
                  type="file"
                  accept="image/*"
                  required
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files?.[0] || null })}
                  className="text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reference Information */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Reference Information
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Reference Person Name *</label>
              <input
                type="text"
                required
                value={formData.referenceName}
                onChange={(e) => setFormData({ ...formData, referenceName: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Reference person full name"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Reference Phone Number *</label>
              <input
                type="tel"
                required
                value={formData.referencePhone}
                onChange={(e) => setFormData({ ...formData, referencePhone: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Reference contact number"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Reference Aadhaar Number *</label>
              <input
                type="text"
                required
                value={formData.referenceIdNumber}
                onChange={(e) => setFormData({ ...formData, referenceIdNumber: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="Reference aadhaar number"
              />
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-gradient-to-r from-[#002d79] to-[#0267ff] text-white py-3.5 rounded-xl font-bold shadow-sm"
        >
          Submit Franchise Application
        </motion.button>

        <p className="text-xs text-gray-500 text-center">
          HQ will review your application, verify details, and assign your dedicated franchise area within 5-7 working days.
        </p>
      </form>
    </div>
  );
}

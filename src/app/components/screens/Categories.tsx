import { Link } from "react-router";
import { Heart, Hospital, Flame, Calendar, Dumbbell, Stethoscope, Briefcase, Shirt, Store, Sofa, Gift, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    id: "wedding",
    name: "Wedding",
    icon: Heart,
    subcategories: [
      { id: "wedding-halls", name: "Wedding Halls" },
      { id: "catering", name: "Catering Services" },
      { id: "decoration", name: "Decoration" },
      { id: "photography", name: "Photography & Videography" },
      { id: "makeup", name: "Makeup Artists" },
      { id: "mehandi", name: "Mehandi Artists" },
    ],
  },
  {
    id: "health",
    name: "Health",
    icon: Hospital,
    subcategories: [
      { id: "govt-hospitals", name: "Govt Hospitals" },
      { id: "private-hospitals", name: "Private Hospitals" },
      { id: "ayurveda", name: "Ayurveda Hospitals" },
      { id: "homeo", name: "Homeo Hospitals" },
      { id: "diagnostic", name: "Diagnostic Centers" },
      { id: "pharmacy", name: "Pharmacies" },
    ],
  },
  {
    id: "cremation",
    name: "Cremation",
    icon: Flame,
    subcategories: [
      { id: "cremation-grounds", name: "Cremation Grounds" },
      { id: "funeral-services", name: "Funeral Services" },
      { id: "ambulance", name: "Ambulance Services" },
    ],
  },
  {
    id: "event",
    name: "Event",
    icon: Calendar,
    subcategories: [
      { id: "event-halls", name: "Event Halls" },
      { id: "dj", name: "DJ Services" },
      { id: "sound-light", name: "Sound & Lighting" },
      { id: "event-planners", name: "Event Planners" },
    ],
  },
  {
    id: "fitness",
    name: "Fitness",
    icon: Dumbbell,
    subcategories: [
      { id: "gyms", name: "Gyms" },
      { id: "yoga", name: "Yoga Centers" },
      { id: "zumba", name: "Zumba Classes" },
      { id: "personal-trainer", name: "Personal Trainers" },
    ],
  },
  {
    id: "medical",
    name: "Medical",
    icon: Stethoscope,
    subcategories: [
      { id: "doctors", name: "Doctors" },
      { id: "dentists", name: "Dentists" },
      { id: "physiotherapy", name: "Physiotherapy" },
      { id: "clinics", name: "Clinics" },
    ],
  },
  {
    id: "offices",
    name: "Offices",
    icon: Briefcase,
    subcategories: [
      { id: "lawyers", name: "Lawyers" },
      { id: "chartered-accountant", name: "Chartered Accountants" },
      { id: "consultancy", name: "Consultancy Services" },
      { id: "insurance", name: "Insurance Agents" },
    ],
  },
  {
    id: "readymade",
    name: "Readymade Dresses",
    icon: Shirt,
    subcategories: [
      { id: "mens-wear", name: "Men's Wear" },
      { id: "womens-wear", name: "Women's Wear" },
      { id: "kids-wear", name: "Kids Wear" },
      { id: "ethnic", name: "Ethnic Wear" },
    ],
  },
  {
    id: "clothing",
    name: "Clothing",
    icon: Store,
    subcategories: [
      { id: "tailors", name: "Tailors" },
      { id: "boutiques", name: "Boutiques" },
      { id: "dry-cleaning", name: "Dry Cleaning" },
      { id: "alteration", name: "Alteration Services" },
    ],
  },
  {
    id: "furniture",
    name: "Furniture",
    icon: Sofa,
    subcategories: [
      { id: "furniture-shops", name: "Furniture Shops" },
      { id: "custom-furniture", name: "Custom Furniture" },
      { id: "interior-design", name: "Interior Design" },
      { id: "furniture-repair", name: "Furniture Repair" },
    ],
  },
];

export function Categories() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5 rounded-b-2xl">
        <h1 className="text-xl text-white font-bold">All Categories</h1>
      </div>

      {/* Offer Ad - Replacing Franchise Banner */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-1 px-1">
          <span className="text-[10px] text-gray-400 font-medium">Sponsored</span>
        </div>
        <Link to="/offer/1">
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#0267ff] to-[#002d79] rounded-xl p-4 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-sm mb-0.5">Category Special Offers</h3>
                <p className="text-white/90 text-xs">Check exclusive deals in your area</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80 flex-shrink-0" />
            </div>
          </motion.div>
        </Link>
      </div>

      <div className="px-4 py-4 grid grid-cols-4 gap-2.5">
        {categories.map((category, index) => (
          <Link key={category.id} to={`/category/${category.id}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.015 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white rounded-lg p-2.5 shadow-sm border border-gray-100"
            >
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-12 h-12 bg-[#0267ff] rounded-lg flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <span className="text-xs text-[#002d79] font-semibold text-center leading-tight">{category.name}</span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}

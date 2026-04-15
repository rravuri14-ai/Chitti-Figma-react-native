import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { Heart, Hospital, Flame, Calendar, Dumbbell, Stethoscope, Briefcase, Shirt, Store, Sofa } from "lucide-react";

const categoryData: Record<string, { name: string; icon: any; subcategories: Array<{ id: string; name: string }> }> = {
  wedding: {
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
  health: {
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
  cremation: {
    name: "Cremation",
    icon: Flame,
    subcategories: [
      { id: "cremation-grounds", name: "Cremation Grounds" },
      { id: "funeral-services", name: "Funeral Services" },
      { id: "ambulance", name: "Ambulance Services" },
    ],
  },
  event: {
    name: "Event",
    icon: Calendar,
    subcategories: [
      { id: "event-halls", name: "Event Halls" },
      { id: "dj", name: "DJ Services" },
      { id: "sound-light", name: "Sound & Lighting" },
      { id: "event-planners", name: "Event Planners" },
    ],
  },
  fitness: {
    name: "Fitness",
    icon: Dumbbell,
    subcategories: [
      { id: "gyms", name: "Gyms" },
      { id: "yoga", name: "Yoga Centers" },
      { id: "zumba", name: "Zumba Classes" },
      { id: "personal-trainer", name: "Personal Trainers" },
    ],
  },
  medical: {
    name: "Medical",
    icon: Stethoscope,
    subcategories: [
      { id: "doctors", name: "Doctors" },
      { id: "dentists", name: "Dentists" },
      { id: "physiotherapy", name: "Physiotherapy" },
      { id: "clinics", name: "Clinics" },
    ],
  },
  offices: {
    name: "Offices",
    icon: Briefcase,
    subcategories: [
      { id: "lawyers", name: "Lawyers" },
      { id: "chartered-accountant", name: "Chartered Accountants" },
      { id: "consultancy", name: "Consultancy Services" },
      { id: "insurance", name: "Insurance Agents" },
    ],
  },
  readymade: {
    name: "Readymade Dresses",
    icon: Shirt,
    subcategories: [
      { id: "mens-wear", name: "Men's Wear" },
      { id: "womens-wear", name: "Women's Wear" },
      { id: "kids-wear", name: "Kids Wear" },
      { id: "ethnic", name: "Ethnic Wear" },
    ],
  },
  clothing: {
    name: "Clothing",
    icon: Store,
    subcategories: [
      { id: "tailors", name: "Tailors" },
      { id: "boutiques", name: "Boutiques" },
      { id: "dry-cleaning", name: "Dry Cleaning" },
      { id: "alteration", name: "Alteration Services" },
    ],
  },
  furniture: {
    name: "Furniture",
    icon: Sofa,
    subcategories: [
      { id: "furniture-shops", name: "Furniture Shops" },
      { id: "custom-furniture", name: "Custom Furniture" },
      { id: "interior-design", name: "Interior Design" },
      { id: "furniture-repair", name: "Furniture Repair" },
    ],
  },
};

// Sample offer ads
const offerAds = [
  {
    id: 1,
    title: "Wedding Season Special",
    description: "Get 30% off on all wedding services",
    link: "/offer/1",
  },
  {
    id: 2,
    title: "Health Checkup Package",
    description: "Complete health checkup at ₹999",
    link: "/offer/2",
  },
];

export function CategoryDetail() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const category = categoryData[categoryId || ""];

  if (!category) {
    return <div>Category not found</div>;
  }

  const Icon = category.icon;

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5">
        <div className="flex items-center gap-3 mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/categories")}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <h1 className="text-xl text-white font-bold">{category.name}</h1>
        </div>

        <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
            <Icon className="w-7 h-7 text-[#0267ff]" strokeWidth={2} />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Browse {category.name} Services</p>
            <p className="text-white/80 text-xs">{category.subcategories.length} subcategories available</p>
          </div>
        </div>
      </div>

      {/* Offer Ad - Replacing Franchise Banner */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-1 px-1">
          <span className="text-[10px] text-gray-400 font-medium">Sponsored</span>
        </div>
        <Link to={offerAds[0].link}>
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#0267ff] to-[#002d79] rounded-xl p-4 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🎁</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-sm mb-0.5">{offerAds[0].title}</h3>
                <p className="text-white/90 text-xs">{offerAds[0].description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80 flex-shrink-0" />
            </div>
          </motion.div>
        </Link>
      </div>

      {/* Subcategories List */}
      <div className="px-4">
        <h2 className="text-[#002d79] font-bold mb-3">Select Service Type</h2>
        <div className="space-y-2">
          {category.subcategories.map((subcategory, index) => (
            <Link key={subcategory.id} to={`/categories/${categoryId}/${subcategory.id}`}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between hover:border-[#0267ff] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0267ff]/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#0267ff]" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[#002d79] font-semibold text-sm">{subcategory.name}</h3>
                    <p className="text-xs text-gray-500">View all providers</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

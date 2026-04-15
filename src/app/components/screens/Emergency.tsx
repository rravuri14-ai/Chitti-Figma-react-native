import { Link } from "react-router";
import { Phone, Droplet, Lightbulb, Wrench, Lock, Zap } from "lucide-react";
import { motion } from "motion/react";

const emergencyServices = [
  {
    id: "plumber",
    name: "Emergency Plumber",
    icon: Droplet,
    gradient: "from-[#1DD3C0] to-[#0EAFA8]",
    phone: "+91 98765 43210",
  },
  {
    id: "electrician",
    name: "Emergency Electrician",
    icon: Lightbulb,
    gradient: "from-[#FFCE54] to-[#F39C12]",
    phone: "+91 98765 43211",
  },
  {
    id: "mechanic",
    name: "Emergency Mechanic",
    icon: Wrench,
    gradient: "from-[#FF7E67] to-[#FF5A3D]",
    phone: "+91 98765 43212",
  },
  {
    id: "locksmith",
    name: "Emergency Locksmith",
    icon: Lock,
    gradient: "from-[#9B8FD9] to-[#7E68C0]",
    phone: "+91 98765 43213",
  },
];

export function Emergency() {
  return (
    <div className="min-h-screen bg-[#FFFBF5]">
      <div className="bg-gradient-to-br from-[#FF7E67] to-[#FC5C65] px-6 py-8 rounded-b-[2.5rem] shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl text-white font-bold">Emergency</h1>
        </div>
        <p className="text-white/90 text-lg">Quick help when you need it</p>
      </div>

      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#FFCE54]/20 to-[#FF7E67]/20 border-l-4 border-[#FFCE54] rounded-2xl p-5 mb-6 shadow-md"
        >
          <p className="text-gray-700 font-medium">
            24/7 emergency services available. Call directly for immediate assistance.
          </p>
        </motion.div>

        <div className="space-y-5">
          {emergencyServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-lg border-2 border-gray-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-18 h-18 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center shadow-md`}>
                  <service.icon className="w-9 h-9 text-white" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-gray-800 font-bold mb-1">{service.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-[#66BB6A] rounded-full animate-pulse" />
                    <p className="text-sm text-gray-600 font-medium">Available 24/7</p>
                  </div>
                </div>
              </div>

              <a href={`tel:${service.phone}`}>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-gradient-to-r from-[#FF7E67] to-[#FC5C65] text-white py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Phone className="w-6 h-6" />
                  <span className="text-lg">Call Now</span>
                </motion.button>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-3xl p-6 shadow-lg border-2 border-gray-100"
        >
          <h3 className="text-lg text-gray-800 font-bold mb-2">Need Other Services?</h3>
          <p className="text-gray-600 mb-5">
            Browse all categories for non-emergency services
          </p>
          <Link to="/categories">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-[#1DD3C0] to-[#9B8FD9] text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              View All Categories
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

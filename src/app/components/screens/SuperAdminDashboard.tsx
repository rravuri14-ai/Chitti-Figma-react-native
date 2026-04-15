import { Link } from "react-router";
import { ArrowLeft, Users, DollarSign, TrendingUp, MapPin, Eye, CheckCircle, XCircle, Clock, Star, Award, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

export function SuperAdminDashboard() {
  const stats = [
    { label: "Total Users", value: "12,543", icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "Revenue", value: "₹45,67,890", icon: DollarSign, color: "from-green-500 to-green-600" },
    { label: "Active Providers", value: "3,456", icon: TrendingUp, color: "from-purple-500 to-purple-600" },
    { label: "Cities", value: "127", icon: MapPin, color: "from-orange-500 to-orange-600" },
  ];

  const pendingApprovals = [
    { id: 1, name: "Rajesh Kumar", type: "Provider", city: "Jaipur", status: "pending" },
    { id: 2, name: "Amit Enterprises", type: "Franchise", city: "Mumbai", status: "pending" },
    { id: 3, name: "Priya Sharma", type: "Affiliate", city: "Delhi", status: "pending" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-4">
          <Link to="/home">
            <motion.div
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.div>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl text-white font-bold">Super Admin Dashboard</h1>
            <p className="text-white/80 text-xs">Complete system overview</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Star className="w-5 h-5 text-white" fill="white" />
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-[#002d79] mb-0.5">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0267ff]" />
              <h2 className="text-[#002d79] font-bold text-sm">Pending Approvals</h2>
              <span className="ml-auto bg-[#0267ff] text-white px-2 py-0.5 rounded-full text-xs font-bold">
                {pendingApprovals.length}
              </span>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {pendingApprovals.map((item) => (
              <motion.div
                key={item.id}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{item.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#002d79] font-semibold text-sm truncate">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{item.type}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{item.city}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center"
                    >
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center"
                    >
                      <XCircle className="w-4 h-4 text-red-600" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3 px-1">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">View All Users</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Analytics</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Manage Awards</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">City Management</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

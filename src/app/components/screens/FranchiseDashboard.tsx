import { Link } from "react-router";
import { ArrowLeft, Building2, DollarSign, Users, TrendingUp, MapPin, Clock, CheckCircle, Eye, FileText, Award } from "lucide-react";
import { motion } from "motion/react";

export function FranchiseDashboard() {
  const stats = [
    { label: "Area Revenue", value: "₹12,45,670", icon: DollarSign, color: "from-green-500 to-green-600" },
    { label: "Active Providers", value: "234", icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "This Month", value: "+18%", icon: TrendingUp, color: "from-purple-500 to-purple-600" },
    { label: "Coverage Area", value: "25 km", icon: MapPin, color: "from-orange-500 to-orange-600" },
  ];

  const recentApplications = [
    { id: 1, name: "Kumar Plumbing", category: "Plumber", date: "Today", status: "pending" },
    { id: 2, name: "Sharma Electricals", category: "Electrician", date: "Yesterday", status: "approved" },
    { id: 3, name: "Singh Carpentry", category: "Carpenter", date: "2 days ago", status: "pending" },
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
            <h1 className="text-xl text-white font-bold">Franchise Dashboard</h1>
            <p className="text-white/80 text-xs">Jaipur North Zone</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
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

        {/* Recent Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0267ff]" />
              <h2 className="text-[#002d79] font-bold text-sm">Recent Applications</h2>
              <span className="ml-auto bg-[#0267ff] text-white px-2 py-0.5 rounded-full text-xs font-bold">
                {recentApplications.filter((a) => a.status === "pending").length}
              </span>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {recentApplications.map((app) => (
              <motion.div
                key={app.id}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{app.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#002d79] font-semibold text-sm truncate">{app.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{app.category}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{app.date}</span>
                    </div>
                  </div>
                  <div>
                    {app.status === "approved" ? (
                      <div className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-semibold">
                        Approved
                      </div>
                    ) : (
                      <div className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs font-semibold">
                        Pending
                      </div>
                    )}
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
              <span className="text-[#002d79] font-semibold text-sm">View Providers</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Approve Apps</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Reports</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Set Weekly Award</span>
            </motion.button>
          </div>
        </div>

        {/* Commission Info */}
        <div className="bg-gradient-to-r from-[#0267ff] to-[#002d79] rounded-xl p-4 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sm">Your Commission</h3>
              <p className="text-white/80 text-xs">This month earnings</p>
            </div>
          </div>
          <p className="text-3xl font-bold">₹45,890</p>
        </div>
      </div>
    </div>
  );
}

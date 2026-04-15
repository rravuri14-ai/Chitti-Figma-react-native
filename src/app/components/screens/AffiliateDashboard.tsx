import { Link } from "react-router";
import { ArrowLeft, TrendingUp, DollarSign, Users, Target, Share2, Award, Copy, CheckCircle, Gift, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function AffiliateDashboard() {
  const [copied, setCopied] = useState(false);
  const referralCode = "CHITTI-AFF-12345";

  const stats = [
    { label: "Total Earnings", value: "₹23,450", icon: DollarSign, color: "from-green-500 to-green-600" },
    { label: "Referrals", value: "87", icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "Conversions", value: "45", icon: Target, color: "from-purple-500 to-purple-600" },
    { label: "This Month", value: "+32%", icon: TrendingUp, color: "from-orange-500 to-orange-600" },
  ];

  const recentReferrals = [
    { id: 1, name: "Rajesh Kumar", type: "Provider", date: "Today", earnings: "₹500", status: "converted" },
    { id: 2, name: "Amit Sharma", type: "Provider", date: "Yesterday", earnings: "₹500", status: "converted" },
    { id: 3, name: "Priya Singh", type: "User", date: "2 days ago", earnings: "₹50", status: "pending" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            <h1 className="text-xl text-white font-bold">Affiliate Dashboard</h1>
            <p className="text-white/80 text-xs">Track your referrals & earnings</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Referral Code Card */}
        <div className="bg-gradient-to-r from-[#0267ff] to-[#002d79] rounded-xl p-4 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-3">
            <Gift className="w-5 h-5" />
            <h3 className="font-bold text-sm">Your Referral Code</h3>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
            <span className="text-lg font-bold tracking-wider">{referralCode}</span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleCopy}
              className="bg-white text-[#0267ff] px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </motion.button>
          </div>
          <p className="text-white/80 text-xs mt-2">Share this code to earn commissions</p>
        </div>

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

        {/* Recent Referrals */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0267ff]" />
              <h2 className="text-[#002d79] font-bold text-sm">Recent Referrals</h2>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {recentReferrals.map((ref) => (
              <motion.div
                key={ref.id}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0267ff] to-[#002d79] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{ref.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#002d79] font-semibold text-sm truncate">{ref.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{ref.type}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{ref.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-600">{ref.earnings}</p>
                    <div className={`text-xs font-semibold mt-0.5 ${
                      ref.status === "converted" ? "text-green-600" : "text-yellow-600"
                    }`}>
                      {ref.status === "converted" ? "✓ Paid" : "Pending"}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Commission Rates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-[#0267ff]" />
            <h2 className="text-[#002d79] font-bold text-sm">Commission Rates</h2>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Provider Registration</span>
              <span className="text-sm font-bold text-[#0267ff]">₹500</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Franchise Registration</span>
              <span className="text-sm font-bold text-[#0267ff]">₹5,000</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">User Sign-up</span>
              <span className="text-sm font-bold text-[#0267ff]">₹50</span>
            </div>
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
                <Share2 className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">Share Code</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-[#0267ff]/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-[#0267ff]" />
              </div>
              <span className="text-[#002d79] font-semibold text-sm">View Analytics</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

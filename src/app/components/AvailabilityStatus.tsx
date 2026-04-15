import { motion } from "motion/react";
import { Circle, Clock, Calendar, BellOff } from "lucide-react";

interface AvailabilityStatusProps {
  currentStatus?: "available" | "busy" | "tomorrow" | "paused";
  onStatusChange?: (status: "available" | "busy" | "tomorrow" | "paused") => void;
  compact?: boolean;
}

export function AvailabilityStatus({
  currentStatus = "available",
  onStatusChange,
  compact = false
}: AvailabilityStatusProps) {
  const statuses = [
    {
      id: "available" as const,
      label: "Free Today",
      icon: Circle,
      color: "green",
      bgClass: "bg-green-100",
      textClass: "text-green-700",
      dotClass: "bg-green-500",
    },
    {
      id: "busy" as const,
      label: "Busy Today",
      icon: Clock,
      color: "red",
      bgClass: "bg-red-100",
      textClass: "text-red-700",
      dotClass: "bg-red-500",
    },
    {
      id: "tomorrow" as const,
      label: "Free Tomorrow",
      icon: Calendar,
      color: "yellow",
      bgClass: "bg-yellow-100",
      textClass: "text-yellow-700",
      dotClass: "bg-yellow-500",
    },
    {
      id: "paused" as const,
      label: "Profile Paused",
      icon: BellOff,
      color: "gray",
      bgClass: "bg-gray-100",
      textClass: "text-gray-700",
      dotClass: "bg-gray-500",
    },
  ];

  if (compact) {
    const current = statuses.find(s => s.id === currentStatus);
    if (!current) return null;

    return (
      <div className={`inline-flex items-center gap-1.5 ${current.bgClass} ${current.textClass} px-2 py-1 rounded-full`}>
        <div className={`w-2 h-2 rounded-full ${current.dotClass}`} />
        <span className="text-xs font-semibold">{current.label}</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <h3 className="text-[#002d79] font-bold text-sm mb-3">Set Your Availability</h3>
      <div className="space-y-2">
        {statuses.map((status) => {
          const Icon = status.icon;
          const isActive = currentStatus === status.id;

          return (
            <motion.button
              key={status.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onStatusChange?.(status.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                isActive
                  ? `${status.bgClass} border-${status.color}-500`
                  : "bg-gray-50 border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className={`w-10 h-10 rounded-full ${isActive ? status.bgClass : "bg-white"} flex items-center justify-center relative`}>
                <Icon className={`w-5 h-5 ${isActive ? status.textClass : "text-gray-400"}`} />
                {isActive && (
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ${status.dotClass} border-2 border-white`} />
                )}
              </div>
              <div className="flex-1 text-left">
                <p className={`font-semibold text-sm ${isActive ? status.textClass : "text-gray-700"}`}>
                  {status.label}
                </p>
                <p className="text-xs text-gray-500">
                  {status.id === "available" && "You'll appear first in search results"}
                  {status.id === "busy" && "Won't show in availability filters"}
                  {status.id === "tomorrow" && "Users can book for tomorrow"}
                  {status.id === "paused" && "Profile hidden, you'll still get messages"}
                </p>
              </div>
              {isActive && (
                <div className={`w-5 h-5 rounded-full ${status.dotClass} flex items-center justify-center`}>
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {currentStatus === "paused" && (
        <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-xs text-yellow-800">
            <strong>Note:</strong> Your profile will be hidden from search results, but users who have your contact can still reach you via messages.
          </p>
        </div>
      )}
    </div>
  );
}

"use client";

// ✅ YE COMPONENT BOOKING STATUS KO COLORED BADGE MEIN DIKHAYEGA
const StatusBadge = ({ status }) => {
  // Status ke hisaab se color aur text set karna
  const getStatusConfig = (status) => {
    const statusLower = status?.toLowerCase();
    
    if (statusLower === "pending") {
      return { text: "Pending", color: "bg-yellow-100 text-yellow-800 border border-yellow-200" };
    }
    if (statusLower === "confirmed") {
      return { text: "Confirmed", color: "bg-green-100 text-green-800 border border-green-200" };
    }
    if (statusLower === "completed") {
      return { text: "Completed", color: "bg-blue-100 text-blue-800 border border-blue-200" };
    }
    if (statusLower === "cancelled") {
      return { text: "Cancelled", color: "bg-red-100 text-red-800 border border-red-200" };
    }
    return { text: "Unknown", color: "bg-gray-100 text-gray-800 border border-gray-200" };
  };

  const config = getStatusConfig(status);

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.color}`}>
      {config.text}
    </span>
  );
};

export default StatusBadge;
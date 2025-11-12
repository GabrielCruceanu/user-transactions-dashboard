import React from "react";
import { Transaction } from "@/types/Transaction";

interface StatusBadgeProps {
  status: Transaction["status"];
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const colorMap = {
    Completed: "bg-green-100 text-green-800",
    Pending: "bg-orange-100 text-orange-800",
    Failed: "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${colorMap[status]}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;

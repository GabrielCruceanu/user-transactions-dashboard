"use client";

import React from "react";
import { formatCurrency } from "@/utils/formatters";

interface TotalCompletedAmountProps {
  amount: number;
}

export const TotalCompletedAmount: React.FC<TotalCompletedAmountProps> = ({
  amount,
}) => {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3 mt-6">
      <div className="flex gap-2.5 font-normal items-center">
        <p className="text-sm leading-none font-medium">
          Total Completed Amount:
        </p>
        <p className="text-lg font-medium text-black">
          {formatCurrency(amount)}
        </p>
      </div>
    </div>
  );
};


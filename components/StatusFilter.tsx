"use client";

import React from "react";
import { TransactionStatus } from "@/types/Transaction";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";

interface StatusFilterProps {
  value: TransactionStatus;
  onChange: (value: TransactionStatus) => void;
}

export const StatusFilter: React.FC<StatusFilterProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-2">
      <Label htmlFor="status-filter">Filter by Status</Label> 
      
    <Select
      value={value}
      onValueChange={(value) => onChange(value as TransactionStatus)}
    >
      <SelectTrigger>
        <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All</SelectItem>
        <SelectItem value="Completed">Completed</SelectItem>
        <SelectItem value="Pending">Pending</SelectItem>
        <SelectItem value="Failed">Failed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

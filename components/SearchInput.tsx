"use client";

import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = "Enter user name...",
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center  gap-2">
      <Label
        htmlFor="search" className="min-w-fit">
        Search by User
      </Label>
      <Input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
};


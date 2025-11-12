"use client";
import React, { useMemo, useState, useEffect } from "react";
import useTransactions from "@/hooks/useTransactions";
import {
  Transaction,
  SortDirection,
  TransactionStatus,
} from "@/types/Transaction";
import { StatusFilter } from "./StatusFilter";
import { SearchInput } from "./SearchInput";
import { TransactionsTable } from "./TransactionsTable";
import { TotalCompletedAmount } from "./TotalCompletedAmount";

const API_URL = "/api/transactions"; // Mock API URL

export const TransactionsDashboard: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const { data: transactions, loading, error } = useTransactions(API_URL);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [statusFilter, setStatusFilter] = useState<TransactionStatus>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortDirection, setSortDirection] = useState<SortDirection | null>(
    null
  );

  const [sortBy, setSortBy] = useState<keyof Transaction | null>(null);

  // Filter and sort logic with memoization
  const processedTransactions = useMemo(() => {
    let filtered = transactions;

    // Apply status filter
    if (statusFilter !== "All") {
      filtered = filtered.filter(
        (transaction) => transaction.status === statusFilter
      );
    }

    // Apply search filter
    if (searchQuery.length > 0) {
      filtered = filtered.filter((transation) =>
        transation.user.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    if (sortBy && sortDirection) {
      filtered = [...filtered].sort((a, b) => {
        const modifier = sortDirection === "asc" ? 1 : -1;
        return (a.amount - b.amount) * modifier;
      });
    }

    return filtered;
  }, [transactions, statusFilter, searchQuery, sortBy, sortDirection]);

  // Calculate total completed amount
  const totalCompletedAmount = useMemo(() => {
    return transactions
      .filter((transaction) => transaction.status === "Completed")
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }, [transactions]);

  const handleSortToggle = () => {
    setSortDirection((prev) => {
      if (!prev) return "asc";
      if (prev === "asc") return "desc";
      return null;
    });
  };

  // Prevent hydration mismatch by only rendering after mount
  if (!mounted) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  // Handle loading and error status
  if (loading)
    return <div className="text-center text-gray-500">Loading...</div>;

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-600">Error loading data</div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Transactions Dashboard</h1>

      {/* Filters */}
      <div className="mb-6 flex gap-4">
        {/* Status Filter */}
        <StatusFilter value={statusFilter} onChange={setStatusFilter} />

        {/* Search Input */}
        <SearchInput value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Table */}
      <TransactionsTable
        transactions={processedTransactions}
        sortDirection={sortDirection}
        onSortToggle={handleSortToggle}
      />

      {/* Summary */}
      <TotalCompletedAmount amount={totalCompletedAmount} />
    </div>
  );
};

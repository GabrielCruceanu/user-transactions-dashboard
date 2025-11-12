export interface Transaction {
  id: number;
  user: string;
  type: "Deposit" | "Withdrawal";
  amount: number;
  status: "Pending" | "Completed" | "Failed";
}

export type TransactionStatus = Transaction["status"] | "All";
export type SortDirection = "asc" | "desc";

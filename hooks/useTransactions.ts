import { useState, useEffect } from "react";
import { Transaction } from "@/types/Transaction";

interface UseTransactionsState {
  data: Transaction[];
  loading: boolean;
  error: Error | null;
}

const useTransactions = (url: string) => {
  const [state, setState] = useState<UseTransactionsState>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = (await response.json()) as Transaction[];
        setState({ data, loading: false, error: null });
      } catch (error: unknown) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: error as Error,
        }));
      }
    };

    fetchTransactions();
  }, [url]);

  return state;
};

export default useTransactions;

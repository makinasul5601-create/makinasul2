import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { produtos as allProdutos, Produto } from "@/data/produtos";

interface CompareContextType {
  compareIds: string[];
  compareProdutos: Produto[];
  isInCompare: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  canAdd: boolean;
}

const CompareContext = createContext<CompareContextType | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const isInCompare = useCallback((id: string) => compareIds.includes(id), [compareIds]);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const compareProdutos = compareIds
    .map(id => allProdutos.find(p => p.id === id))
    .filter(Boolean) as Produto[];

  return (
    <CompareContext.Provider value={{
      compareIds,
      compareProdutos,
      isInCompare,
      toggleCompare,
      clearCompare,
      canAdd: compareIds.length < 3,
    }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}

import { Link } from "wouter";
import { X, ArrowRight, GitCompareArrows } from "lucide-react";
import { useCompare } from "@/contexts/CompareContext";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ProductImage";

export function CompareBar() {
  const { compareProdutos, toggleCompare, clearCompare } = useCompare();

  if (compareProdutos.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-2xl">
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        {/* Icon + label */}
        <div className="hidden sm:flex items-center gap-2 shrink-0 text-foreground font-semibold text-sm">
          <GitCompareArrows className="w-5 h-5 text-primary" />
          <span>Comparar</span>
          <span className="ml-1 text-xs bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {compareProdutos.length}
          </span>
        </div>

        {/* Products */}
        <div className="flex gap-3 flex-1 overflow-x-auto no-scrollbar">
          {compareProdutos.map(p => (
            <div key={p.id} className="relative flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 shrink-0 border border-border">
              <div className="w-10 h-10 rounded overflow-hidden bg-white border border-border shrink-0">
                <ProductImage
                  codigo={p.codigo}
                  marca={p.marca}
                  categoria={p.categoria}
                  nome={p.nome}
                  className="w-full h-full object-contain"
                  size="card"
                />
              </div>
              <div className="max-w-[120px]">
                <p className="text-xs font-mono text-muted-foreground leading-none mb-0.5">{p.codigo}</p>
                <p className="text-xs font-semibold text-foreground leading-snug line-clamp-1">{p.nome}</p>
              </div>
              <button
                onClick={() => toggleCompare(p.id)}
                className="ml-1 p-0.5 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-700 transition-colors"
                aria-label="Remover da comparação"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {/* Empty slots */}
          {Array.from({ length: 3 - compareProdutos.length }).map((_, i) => (
            <div key={i} className="flex items-center justify-center w-32 h-14 rounded-lg border-2 border-dashed border-gray-200 text-xs text-gray-400 shrink-0">
              + adicionar
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearCompare}
            className="text-xs text-muted-foreground hover:text-foreground underline transition-colors hidden sm:block"
          >
            Limpar
          </button>
          <Link href="/comparar">
            <Button
              size="sm"
              disabled={compareProdutos.length < 2}
              className="flex items-center gap-1.5"
            >
              Comparar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

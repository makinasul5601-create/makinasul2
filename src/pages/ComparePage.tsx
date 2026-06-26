import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X, CheckCircle2, GitCompareArrows } from "lucide-react";
import { useCompare } from "@/contexts/CompareContext";
import { ProductImage } from "@/components/ProductImage";
import { categorias } from "@/data/produtos";
import { useSEO } from "@/hooks/useSEO";

const BRAND_COLORS: Record<string, { bg: string; text: string }> = {
  Makita: { bg: "#e4003a", text: "#fff" },
  Bosch:  { bg: "#005691", text: "#fff" },
};

export default function ComparePage() {
  useSEO({
    title: "Comparar Produtos",
    description: "Compare especificações e características de até 3 produtos Makita e Bosch lado a lado.",
  });

  const { compareProdutos, toggleCompare, clearCompare } = useCompare();

  const getCategoryLabel = (catId: string, subId: string) => {
    const cat = categorias.find(c => c.id === catId);
    const sub = cat?.subcategorias.find(s => s.id === subId);
    return sub?.label ?? cat?.label ?? catId;
  };

  if (compareProdutos.length === 0) {
    return (
      <div className="min-h-screen flex flex-col pt-24 bg-background">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
          <GitCompareArrows className="w-16 h-16 text-gray-300 mb-6" />
          <h1 className="text-2xl font-bold text-foreground mb-3">Nenhum produto selecionado</h1>
          <p className="text-muted-foreground mb-8">
            Adicione produtos ao comparador clicando em "Comparar" na página do catálogo ou do produto.
          </p>
          <Link href="/catalogo">
            <Button>Ir para o catálogo</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Find max specs/vantagens count across products
  const maxSpecs = Math.max(...compareProdutos.map(p => p.especificacoes.length));
  const maxVant  = Math.max(...compareProdutos.map(p => p.vantagens.length));

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-background">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href="/catalogo">
              <Button variant="ghost" size="sm" className="pl-2">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Catálogo
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <GitCompareArrows className="w-6 h-6 text-primary" />
              Comparar Produtos
            </h1>
          </div>
          <Button variant="outline" size="sm" onClick={clearCompare}>
            <X className="w-4 h-4 mr-1" />
            Limpar tudo
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[600px]">
            <colgroup>
              <col className="w-36" />
              {compareProdutos.map(p => <col key={p.id} />)}
            </colgroup>

            {/* Product headers */}
            <thead>
              <tr>
                <th className="bg-gray-50 border border-border p-4 text-left text-sm font-semibold text-muted-foreground rounded-tl-xl" />
                {compareProdutos.map(p => {
                  const bc = BRAND_COLORS[p.marca];
                  return (
                    <th key={p.id} className="bg-white border border-border p-4 align-top">
                      <div className="flex flex-col items-center gap-3">
                        <div className="relative w-36 h-36 rounded-xl overflow-hidden bg-gray-50 border border-border">
                          <ProductImage
                            codigo={p.codigo}
                            marca={p.marca}
                            categoria={p.categoria}
                            nome={p.nome}
                            className="w-full h-full"
                            size="detail"
                          />
                          {bc && (
                            <span
                              className="absolute top-2 left-2 text-xs font-bold px-1.5 py-0.5 rounded"
                              style={{ background: bc.bg, color: bc.text }}
                            >
                              {p.marca}
                            </span>
                          )}
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-mono text-muted-foreground mb-1">{p.codigo}</p>
                          <h3 className="font-bold text-sm text-foreground leading-snug">{p.nome}</h3>
                        </div>
                        <button
                          onClick={() => toggleCompare(p.id)}
                          className="text-xs text-muted-foreground hover:text-red-500 underline transition-colors"
                        >
                          Remover
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {/* Marca */}
              <tr>
                <td className="bg-gray-50 border border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Marca</td>
                {compareProdutos.map(p => {
                  const bc = BRAND_COLORS[p.marca];
                  return (
                    <td key={p.id} className="bg-white border border-border px-4 py-3 text-sm text-center">
                      <span className="inline-block font-bold px-2 py-0.5 rounded text-xs" style={bc ? { background: bc.bg, color: bc.text } : {}}>
                        {p.marca}
                      </span>
                    </td>
                  );
                })}
              </tr>

              {/* Categoria */}
              <tr className="bg-gray-50/50">
                <td className="bg-gray-50 border border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Categoria</td>
                {compareProdutos.map(p => (
                  <td key={p.id} className="bg-white border border-border px-4 py-3 text-sm text-center text-muted-foreground">
                    {getCategoryLabel(p.categoria, p.subcategoria)}
                  </td>
                ))}
              </tr>

              {/* Descrição */}
              <tr>
                <td className="bg-gray-50 border border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Descrição</td>
                {compareProdutos.map(p => (
                  <td key={p.id} className="bg-white border border-border px-4 py-3 text-sm text-muted-foreground">
                    {p.descricao}
                  </td>
                ))}
              </tr>

              {/* Especificações */}
              <tr>
                <td colSpan={compareProdutos.length + 1} className="bg-primary/5 border border-border px-4 py-2 text-xs font-bold text-primary uppercase tracking-wide">
                  Especificações Técnicas
                </td>
              </tr>
              {Array.from({ length: maxSpecs }).map((_, i) => (
                <tr key={`spec-${i}`} className={i % 2 === 0 ? "" : "bg-gray-50/30"}>
                  <td className="bg-gray-50 border border-border px-4 py-2 text-xs text-muted-foreground">#{i + 1}</td>
                  {compareProdutos.map(p => (
                    <td key={p.id} className="bg-white border border-border px-4 py-2 text-sm text-muted-foreground">
                      {p.especificacoes[i] ?? <span className="text-gray-300">—</span>}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Vantagens */}
              <tr>
                <td colSpan={compareProdutos.length + 1} className="bg-primary/5 border border-border px-4 py-2 text-xs font-bold text-primary uppercase tracking-wide">
                  Vantagens
                </td>
              </tr>
              {Array.from({ length: maxVant }).map((_, i) => (
                <tr key={`vant-${i}`} className={i % 2 === 0 ? "" : "bg-gray-50/30"}>
                  <td className="bg-gray-50 border border-border px-4 py-2 text-xs text-muted-foreground">#{i + 1}</td>
                  {compareProdutos.map(p => (
                    <td key={p.id} className="bg-white border border-border px-4 py-2 text-sm">
                      {p.vantagens[i]
                        ? <span className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />{p.vantagens[i]}</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                  ))}
                </tr>
              ))}

              {/* CTA Row */}
              <tr>
                <td className="bg-gray-50 border border-border px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Cotação</td>
                {compareProdutos.map(p => (
                  <td key={p.id} className="bg-white border border-border px-4 py-3 text-center">
                    <a
                      href={`https://wa.me/5551983433435?text=${encodeURIComponent(`Olá! Tenho interesse no produto *${p.nome}* (Cód: ${p.codigo}). Podem me enviar uma cotação?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm" className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs">
                        Cotar via WhatsApp
                      </Button>
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </div>
  );
}

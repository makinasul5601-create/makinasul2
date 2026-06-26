import { useRoute, Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle, CheckCircle2, ChevronRight, GitCompareArrows } from "lucide-react";
import { produtos, categorias } from "@/data/produtos";
import { ProductImage } from "@/components/ProductImage";
import NotFound from "@/pages/not-found";
import { useSEO } from "@/hooks/useSEO";
import { useCompare } from "@/contexts/CompareContext";
import { track } from "@/hooks/useTrack";
import { useEffect } from "react";

const BRAND_COLORS: Record<string, { bg: string; text: string }> = {
  Makita: { bg: "#e4003a", text: "#fff" },
  Bosch:  { bg: "#005691", text: "#fff" },
};

export default function ProductPage() {
  const [match, params] = useRoute("/produto/:id");
  const { toggleCompare, isInCompare } = useCompare();

  const produto = params?.id ? produtos.find(p => p.id === params.id) : undefined;

  useSEO({
    title: produto ? `${produto.nome} (${produto.codigo})` : "Produto",
    description: produto ? produto.descricao : "Detalhe do produto Makinasul",
  });

  useEffect(() => {
    if (produto) {
      track("product_view", { productId: produto.id, productName: produto.nome, source: "product_page" });
    }
  }, [produto?.id]);

  if (!match || !params?.id) return <NotFound />;
  if (!produto) return <NotFound />;

  const categoria = categorias.find(c => c.id === produto.categoria);
  const subcategoria = categoria?.subcategorias.find(s => s.id === produto.subcategoria);
  const bc = BRAND_COLORS[produto.marca];

  // Related products: same subcategory, different product, up to 4
  const related = produtos
    .filter(p => p.subcategoria === produto.subcategoria && p.id !== produto.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-background">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-muted-foreground mb-6 flex-wrap gap-1">
          <Link href="/catalogo" className="hover:text-primary transition-colors">Catálogo</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/catalogo?cat=${produto.categoria}`} className="hover:text-primary transition-colors">
            {categoria?.label ?? produto.categoria}
          </Link>
          {subcategoria && (
            <>
              <ChevronRight className="w-4 h-4" />
              <Link href={`/catalogo?cat=${produto.categoria}&sub=${produto.subcategoria}`} className="hover:text-primary transition-colors">
                {subcategoria.label}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium truncate max-w-[200px]">{produto.nome}</span>
        </nav>

        <Link href="/catalogo" className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao catálogo
        </Link>

        {/* Product Card */}
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden mb-12">
          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="md:w-1/2 border-b md:border-b-0 md:border-r border-border relative overflow-hidden min-h-[380px]">
              <ProductImage
                codigo={produto.codigo}
                marca={produto.marca}
                categoria={produto.categoria}
                nome={produto.nome}
                className="w-full h-full min-h-[380px]"
                size="detail"
              />
              {bc && (
                <span
                  className="absolute top-4 left-4 text-sm font-bold px-3 py-1 rounded shadow"
                  style={{ background: bc.bg, color: bc.text }}
                >
                  {produto.marca}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
              <div className="inline-block bg-gray-100 text-gray-500 font-mono px-3 py-1 rounded text-xs mb-3 w-max uppercase tracking-widest">
                Ref: {produto.codigo}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 leading-tight">
                {produto.nome}
              </h1>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {produto.descricao}
              </p>

              <div className="space-y-8 flex-grow">
                {produto.especificacoes && produto.especificacoes.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-3 border-b pb-2">
                      Especificações Técnicas
                    </h3>
                    <ul className="space-y-2">
                      {produto.especificacoes.map((spec, i) => (
                        <li key={i} className="flex items-start text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {produto.vantagens && produto.vantagens.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-3 border-b pb-2">
                      Por que escolher este produto
                    </h3>
                    <ul className="space-y-2.5">
                      {produto.vantagens.map((v, i) => (
                        <li key={i} className="flex items-start text-sm text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="mt-10 pt-6 border-t border-border space-y-3">
                <a
                  href={`https://wa.me/5551983433435?text=${encodeURIComponent(`Olá! Gostaria de solicitar uma cotação para o produto *${produto.nome}* (Cód: ${produto.codigo}). Podem me ajudar?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  onClick={() => track("whatsapp_click", { source: "product_page", productId: produto.id, productName: produto.nome })}
                >
                  <Button size="lg" className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white h-13 text-base shadow-md">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Solicitar Cotação pelo WhatsApp
                  </Button>
                </a>
                <div className="flex gap-2">
                  <Link href={`/catalogo?cat=${produto.categoria}&sub=${produto.subcategoria}`} className="flex-1">
                    <Button variant="outline" size="lg" className="w-full">
                      Ver mais em {subcategoria?.label ?? categoria?.label}
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => toggleCompare(produto.id)}
                    className={`shrink-0 flex items-center gap-2 ${
                      isInCompare(produto.id)
                        ? "bg-primary text-white border-primary hover:bg-primary/90"
                        : "hover:border-primary hover:text-primary"
                    }`}
                    title={isInCompare(produto.id) ? "Remover da comparação" : "Adicionar à comparação"}
                  >
                    <GitCompareArrows className="w-5 h-5" />
                    <span className="hidden sm:inline">{isInCompare(produto.id) ? "Comparando" : "Comparar"}</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-foreground">
                Outros em {subcategoria?.label ?? categoria?.label}
              </h2>
              <Link
                href={`/catalogo?cat=${produto.categoria}&sub=${produto.subcategoria}`}
                className="text-sm text-primary hover:underline font-medium flex items-center gap-1"
              >
                Ver todos <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((rel) => {
                const rbc = BRAND_COLORS[rel.marca];
                return (
                  <Link key={rel.id} href={`/produto/${rel.id}`} className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/30 transition-all flex flex-col">
                    <div className="aspect-square relative overflow-hidden bg-gray-50">
                      <ProductImage
                        codigo={rel.codigo}
                        marca={rel.marca}
                        categoria={rel.categoria}
                        nome={rel.nome}
                        className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                        size="card"
                      />
                      {rbc && (
                        <span
                          className="absolute top-2 left-2 text-xs font-bold px-1.5 py-0.5 rounded"
                          style={{ background: rbc.bg, color: rbc.text }}
                        >
                          {rel.marca}
                        </span>
                      )}
                    </div>
                    <div className="p-3 flex-grow flex flex-col">
                      <p className="text-xs font-mono text-muted-foreground mb-1">{rel.codigo}</p>
                      <h4 className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {rel.nome}
                      </h4>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

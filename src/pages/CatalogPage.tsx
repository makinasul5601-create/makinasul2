import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, MessageCircle, ArrowLeft, ArrowRight, SlidersHorizontal, ChevronDown, GitCompareArrows } from "lucide-react";
import { produtos, categorias } from "@/data/produtos";
import { ProductImage } from "@/components/ProductImage";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSEO } from "@/hooks/useSEO";
import { useCompare } from "@/contexts/CompareContext";
import { track } from "@/hooks/useTrack";

const BRAND_COLORS: Record<string, { bg: string; text: string }> = {
  Makita: { bg: "#e4003a", text: "#fff" },
  Bosch: { bg: "#005691", text: "#fff" },
};

export default function CatalogPage() {
  useSEO({
    title: "Catálogo de Produtos",
    description: "Catálogo completo de ferramentas Makita e Bosch. Furadeiras, esmerilhadeiras, serras, marteletes e muito mais. Distribuidor autorizado em Porto Alegre.",
  });

  const { toggleCompare, isInCompare, canAdd } = useCompare();

  const [location] = useLocation();
  const isMobile = useIsMobile();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [brandFilter, setBrandFilter] = useState<string>("Todos");

  // Desktop flyout state
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [flyoutTop, setFlyoutTop] = useState(0);

  // Mobile: show/hide sub-category strip
  const [mobileSubOpen, setMobileSubOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    const sub = params.get("sub");
    if (cat) { setActiveCategory(cat); setMobileSubOpen(true); }
    if (sub) setActiveSubcategory(sub);
  }, [location]);

  const updateUrl = (cat: string | null, sub: string | null) => {
    const url = new URL(window.location.href);
    if (cat) url.searchParams.set("cat", cat); else url.searchParams.delete("cat");
    if (sub) url.searchParams.set("sub", sub); else url.searchParams.delete("sub");
    window.history.pushState({}, "", url);
  };

  const handleCategoryClick = (catId: string) => {
    if (activeCategory === catId && !activeSubcategory) {
      // On mobile tapping same category toggles subcategory strip
      setMobileSubOpen(v => !v);
    } else {
      setActiveCategory(catId);
      setActiveSubcategory(null);
      setMobileSubOpen(true);
      setSearch("");
      setBrandFilter("Todos");
      updateUrl(catId, null);
    }
    closeFlyout();
  };

  const handleSubcategoryClick = (catId: string, subId: string) => {
    setActiveCategory(catId);
    setActiveSubcategory(subId);
    setMobileSubOpen(false);
    setSearch("");
    setBrandFilter("Todos");
    updateUrl(catId, subId);
    closeFlyout();
  };

  const clearSelection = () => {
    setActiveCategory(null);
    setActiveSubcategory(null);
    setMobileSubOpen(false);
    setSearch("");
    setBrandFilter("Todos");
    updateUrl(null, null);
    closeFlyout();
  };

  const goBackToCategory = () => {
    setActiveSubcategory(null);
    setBrandFilter("Todos");
    updateUrl(activeCategory, null);
  };

  // ── Desktop flyout logic ──────────────────────────────────────────
  const openFlyout = useCallback((catId: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setHoveredCategory(catId);
  }, []);

  const scheduledClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setHoveredCategory(null), 120);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  const closeFlyout = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setHoveredCategory(null);
  }, []);

  useEffect(() => {
    if (!hoveredCategory) return;
    const el = categoryRefs.current.get(hoveredCategory);
    const sidebar = sidebarRef.current;
    if (el && sidebar) {
      const elRect = el.getBoundingClientRect();
      const sidebarRect = sidebar.getBoundingClientRect();
      setFlyoutTop(elRect.top - sidebarRect.top + sidebar.scrollTop);
    }
  }, [hoveredCategory]);

  // ── Filters ───────────────────────────────────────────────────────
  const filteredProdutos = useMemo(() => {
    let result = produtos;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.nome.toLowerCase().includes(q) ||
        p.codigo.toLowerCase().includes(q) ||
        p.marca.toLowerCase().includes(q) ||
        p.descricao.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    } else {
      if (activeSubcategory) {
        result = result.filter(p => p.subcategoria === activeSubcategory);
      } else if (activeCategory) {
        result = result.filter(p => p.categoria === activeCategory);
      } else {
        result = [];
      }
    }
    if (brandFilter !== "Todos") result = result.filter(p => p.marca === brandFilter);
    return result;
  }, [search, activeCategory, activeSubcategory, brandFilter]);

  const activeCategoryData = activeCategory ? categorias.find(c => c.id === activeCategory) : null;
  const activeSubcategoryData = activeSubcategory
    ? activeCategoryData?.subcategorias.find(s => s.id === activeSubcategory)
    : null;

  const isLandingState = !activeCategory && !activeSubcategory && !search.trim();
  const showingProducts = !isLandingState;

  const availableBrands = useMemo(() => {
    let base = produtos;
    if (search.trim()) {
      const q = search.toLowerCase();
      base = base.filter(p =>
        p.nome.toLowerCase().includes(q) || p.codigo.toLowerCase().includes(q) ||
        p.marca.toLowerCase().includes(q) || p.descricao.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    } else if (activeSubcategory) {
      base = base.filter(p => p.subcategoria === activeSubcategory);
    } else if (activeCategory) {
      base = base.filter(p => p.categoria === activeCategory);
    } else {
      return [];
    }
    return Array.from(new Set(base.map(p => p.marca))).sort();
  }, [search, activeCategory, activeSubcategory]);

  const hoveredCategoryData = hoveredCategory ? categorias.find(c => c.id === hoveredCategory) : null;

  // ── MOBILE LAYOUT ─────────────────────────────────────────────────
  const MobileNav = () => (
    <div className="mb-4">
      {/* Horizontal category strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={clearSelection}
          className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            !activeCategory && !activeSubcategory && !search.trim()
              ? "bg-primary text-white border-primary"
              : "bg-white text-gray-600 border-border"
          }`}
        >
          Todos
        </button>
        {categorias.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              activeCategory === cat.id
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-600 border-border hover:border-primary/50"
            }`}
          >
            <span className="font-bold opacity-60 text-xs">
              {cat.numero.toString().padStart(2, "0")}
            </span>
            <span className="whitespace-nowrap">{cat.label}</span>
            {activeCategory === cat.id && (
              <ChevronDown className={`w-3 h-3 transition-transform ${mobileSubOpen ? "rotate-180" : ""}`} />
            )}
          </button>
        ))}
      </div>

      {/* Subcategory pills — collapsible strip */}
      {activeCategory && activeCategoryData && mobileSubOpen && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => { setActiveSubcategory(null); setBrandFilter("Todos"); updateUrl(activeCategory, null); setMobileSubOpen(false); }}
            className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              !activeSubcategory
                ? "bg-primary/90 text-white border-primary"
                : "bg-white text-gray-600 border-border"
            }`}
          >
            Ver todos
          </button>
          {activeCategoryData.subcategorias.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleSubcategoryClick(activeCategory, sub.id)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                activeSubcategory === sub.id
                  ? "bg-primary/90 text-white border-primary"
                  : "bg-white text-gray-600 border-border"
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col pt-16 md:pt-24 bg-background">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col mb-5 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1 md:mb-2">Catálogo de Produtos</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Navegue por nossa linha completa de ferramentas, equipamentos e acessórios profissionais.
          </p>
        </div>

        {/* ── MOBILE navigation ─────────────────────────────────── */}
        {isMobile && <MobileNav />}

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">

          {/* ── DESKTOP Sidebar ───────────────────────────────────── */}
          {!isMobile && (
            <div className="relative w-[280px] shrink-0">
              <div
                ref={sidebarRef}
                className="overflow-y-auto max-h-[calc(100vh-8rem)] sticky top-24 pb-8 no-scrollbar bg-white rounded-xl border border-border shadow-sm p-4"
                onMouseLeave={scheduledClose}
              >
                <h3 className="font-semibold text-foreground mb-4 px-2">Categorias</h3>
                <div className="space-y-1">
                  <button
                    onClick={clearSelection}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      !activeCategory && !activeSubcategory && !search.trim()
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    Início do Catálogo
                  </button>

                  {categorias.map((cat) => (
                    <div
                      key={cat.id}
                      ref={(el) => { if (el) categoryRefs.current.set(cat.id, el); }}
                    >
                      <div
                        className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg cursor-pointer transition-colors select-none ${
                          hoveredCategory === cat.id
                            ? "bg-primary/10 text-primary"
                            : activeCategory === cat.id
                            ? "bg-primary/8 text-primary"
                            : "hover:bg-gray-50 text-gray-700"
                        }`}
                        onClick={() => handleCategoryClick(cat.id)}
                        onMouseEnter={() => openFlyout(cat.id)}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 transition-colors ${
                            hoveredCategory === cat.id || activeCategory === cat.id
                              ? "bg-primary text-white"
                              : "bg-primary/10 text-primary"
                          }`}>
                            {cat.numero.toString().padStart(2, "0")}
                          </span>
                          <span className="text-sm font-medium">{cat.label}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 shrink-0 transition-all duration-150 ${
                          hoveredCategory === cat.id ? "text-primary translate-x-0.5" : "text-gray-300"
                        }`} />
                      </div>

                      {activeCategory === cat.id && activeSubcategory && (
                        <div className="pl-12 pt-0.5 pb-1">
                          <span className="text-xs text-primary/70 font-medium truncate block">
                            ↳ {activeCategoryData?.subcategorias.find(s => s.id === activeSubcategory)?.label}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Flyout panel */}
              {hoveredCategoryData && (
                <div
                  className="absolute left-full top-0 z-50 ml-3"
                  style={{ top: flyoutTop }}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduledClose}
                >
                  <div className="absolute -left-1.5 top-4 w-3 h-3 bg-white border-l border-t border-border rotate-[-135deg] shadow-[-2px_2px_4px_rgba(0,0,0,0.06)]" />
                  <div className="bg-white border border-border rounded-xl shadow-xl overflow-hidden min-w-[220px] max-w-[260px]">
                    <div className="px-4 py-3 border-b border-border bg-gray-50/80 flex items-center gap-2.5">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold shrink-0">
                        {hoveredCategoryData.numero.toString().padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-foreground leading-tight">
                        {hoveredCategoryData.label}
                      </span>
                    </div>
                    <div className="py-1.5">
                      <button
                        onClick={() => handleCategoryClick(hoveredCategoryData.id)}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                          activeCategory === hoveredCategoryData.id && !activeSubcategory
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-gray-600 hover:bg-gray-50 hover:text-foreground"
                        }`}
                      >
                        <span>Ver todos</span>
                        {activeCategory === hoveredCategoryData.id && !activeSubcategory && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                      </button>
                      {hoveredCategoryData.subcategorias.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleSubcategoryClick(hoveredCategoryData.id, sub.id)}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
                            activeSubcategory === sub.id
                              ? "bg-primary/10 text-primary font-medium"
                              : "text-gray-600 hover:bg-gray-50 hover:text-foreground"
                          }`}
                        >
                          <span>{sub.label}</span>
                          {activeSubcategory === sub.id && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Main Area ─────────────────────────────────────────── */}
          <div className="flex-1 min-w-0 w-full">
            {/* Search Bar */}
            <div className="bg-white p-3 md:p-4 rounded-xl border border-border shadow-sm mb-4">
              <div className="relative">
                <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 md:w-5 md:h-5" />
                <Input
                  placeholder="Buscar por nome, código ou marca..."
                  className="pl-10 md:pl-12 h-10 md:h-12 text-sm md:text-base bg-gray-50 border-gray-200 focus-visible:ring-primary"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setBrandFilter("Todos"); }}
                />
              </div>
            </div>

            {/* Breadcrumb / Back */}
            {!search.trim() && activeCategory && (
              <div className="mb-3 flex items-center gap-2">
                {activeSubcategory ? (
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/5 pl-2 text-xs md:text-sm" onClick={goBackToCategory}>
                    <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                    <span className="truncate max-w-[120px] md:max-w-none">{activeCategoryData?.label}</span>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/5 pl-2 text-xs md:text-sm" onClick={clearSelection}>
                    <ArrowLeft className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                    Início
                  </Button>
                )}
                <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
                <h2 className="text-sm md:text-lg font-bold text-foreground truncate">
                  {activeSubcategoryData ? activeSubcategoryData.label : activeCategoryData?.label}
                </h2>
              </div>
            )}

            {/* Subcategory Pills — desktop only (mobile uses the top strip) */}
            {!isMobile && !search.trim() && activeCategory && !activeSubcategory && activeCategoryData && (
              <div className="flex flex-wrap gap-2 mb-5">
                {activeCategoryData.subcategorias.map((sub) => {
                  const count = produtos.filter(p => p.subcategoria === sub.id).length;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => handleSubcategoryClick(activeCategory, sub.id)}
                      className="px-3 py-1.5 rounded-full text-sm font-medium border border-border hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors bg-white text-gray-600"
                    >
                      {sub.label}
                      <span className="ml-1.5 text-xs text-muted-foreground">({count})</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Filters Bar */}
            {showingProducts && availableBrands.length > 1 && (
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground font-medium">
                  <SlidersHorizontal className="w-3 h-3 md:w-4 md:h-4" />
                  Marca:
                </span>
                {["Todos", ...availableBrands].map((brand) => {
                  const bc = BRAND_COLORS[brand];
                  const isActive = brandFilter === brand;
                  return (
                    <button
                      key={brand}
                      onClick={() => setBrandFilter(brand)}
                      className={`px-2.5 py-1 rounded-full text-xs md:text-sm font-semibold border transition-all ${
                        isActive ? "shadow-sm scale-105" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                      }`}
                      style={
                        isActive && bc
                          ? { background: bc.bg, color: bc.text, borderColor: bc.bg }
                          : isActive
                          ? { background: "#111", color: "#fff", borderColor: "#111" }
                          : {}
                      }
                    >
                      {brand}
                    </button>
                  );
                })}
                <span className="ml-auto text-xs md:text-sm text-muted-foreground">
                  {filteredProdutos.length} produto{filteredProdutos.length !== 1 ? "s" : ""}
                </span>
              </div>
            )}

            {/* Content */}
            {isLandingState ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
                {categorias.map((cat) => {
                  const count = produtos.filter(p => p.categoria === cat.id).length;
                  return (
                    <div
                      key={cat.id}
                      className="bg-white border border-border rounded-xl p-4 md:p-6 cursor-pointer hover:shadow-md hover:border-primary/40 transition-all group"
                      onClick={() => handleCategoryClick(cat.id)}
                    >
                      <div className="flex items-center justify-between mb-2 md:mb-3">
                        <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 text-primary font-bold text-base md:text-lg">
                          {cat.numero.toString().padStart(2, "0")}
                        </span>
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-gray-300 group-hover:text-primary transition-colors" />
                      </div>
                      <h3 className="font-bold text-base md:text-lg text-foreground mb-1 group-hover:text-primary transition-colors leading-snug">
                        {cat.label}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground">{count} produtos disponíveis</p>
                      <div className="flex flex-wrap gap-1 mt-2 md:mt-3">
                        {cat.subcategorias.slice(0, 3).map(s => (
                          <span key={s.id} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                            {s.label}
                          </span>
                        ))}
                        {cat.subcategorias.length > 3 && (
                          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                            +{cat.subcategorias.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : filteredProdutos.length === 0 ? (
              <div className="bg-white p-10 md:p-16 text-center rounded-xl border border-border">
                <Search className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3 md:mb-4" />
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">Nenhum produto encontrado</h3>
                <p className="text-sm md:text-base text-muted-foreground mb-5 md:mb-6">
                  Tente outros termos ou limpe os filtros aplicados.
                </p>
                <Button onClick={clearSelection}>Limpar busca e filtros</Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
                {filteredProdutos.map((produto) => {
                  const subLabel = categorias
                    .find(c => c.id === produto.categoria)?.subcategorias
                    .find(s => s.id === produto.subcategoria)?.label ?? "";
                  const bc = BRAND_COLORS[produto.marca];

                  return (
                    <div key={produto.id} className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/30 transition-all flex flex-col group">
                      <Link href={`/produto/${produto.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                        <ProductImage
                          codigo={produto.codigo}
                          marca={produto.marca}
                          categoria={produto.categoria}
                          nome={produto.nome}
                          className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                          size="card"
                        />
                        <span
                          className="absolute top-2 left-2 text-xs font-bold px-1.5 py-0.5 rounded shadow-sm"
                          style={bc ? { background: bc.bg, color: bc.text } : { background: "#374151", color: "#fff" }}
                        >
                          {produto.marca}
                        </span>
                        {(search.trim() || (activeCategory && !activeSubcategory)) && subLabel && (
                          <span className="absolute top-2 right-2 text-xs bg-white/90 backdrop-blur-sm text-gray-600 px-1.5 py-0.5 rounded border border-gray-200 shadow-sm hidden sm:block">
                            {subLabel}
                          </span>
                        )}
                      </Link>

                      <div className="p-3 md:p-4 flex flex-col flex-grow">
                        <p className="text-xs font-mono text-muted-foreground mb-0.5">{produto.codigo}</p>
                        <h3 className="font-bold text-foreground text-sm md:text-base leading-snug mb-1.5 md:mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {produto.nome}
                        </h3>
                        <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 mb-3 md:mb-4 flex-grow hidden sm:block">
                          {produto.descricao}
                        </p>

                        <div className="flex gap-1.5 md:gap-2 mt-auto">
                          <Link href={`/produto/${produto.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full text-xs md:text-sm h-8 md:h-9">
                              Ver Detalhes
                            </Button>
                          </Link>
                          <button
                            onClick={() => toggleCompare(produto.id)}
                            title={isInCompare(produto.id) ? "Remover da comparação" : (!canAdd ? "Máximo 3 produtos" : "Adicionar à comparação")}
                            className={`h-8 md:h-9 px-2 rounded-md border text-xs transition-all shrink-0 flex items-center gap-1 ${
                              isInCompare(produto.id)
                                ? "bg-primary text-white border-primary"
                                : canAdd
                                  ? "border-border text-muted-foreground hover:border-primary hover:text-primary"
                                  : "border-border text-gray-300 cursor-not-allowed"
                            }`}
                            disabled={!isInCompare(produto.id) && !canAdd}
                          >
                            <GitCompareArrows className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={`https://wa.me/5551983433435?text=${encodeURIComponent(`Olá! Gostaria de solicitar cotação do produto *${produto.nome}* (Cód: ${produto.codigo}). Podem me ajudar?`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => track("whatsapp_click", { source: "catalog_card", productId: produto.id, productName: produto.nome })}
                          >
                            <Button size="sm" className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-2 md:px-3 h-8 md:h-9">
                              <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

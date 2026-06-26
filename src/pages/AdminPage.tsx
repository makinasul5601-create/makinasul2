import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MessageCircle, FileText, Wrench, Eye, LogOut, RefreshCw,
  TrendingUp, Lock, BarChart2
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────────── */
interface TotalRow   { type: string; count: number; }
interface DailyRow   { day: string; type: string; count: number; }
interface ProductRow { productId: string | null; productName: string | null; count: number; }
interface EventRow   { id: number; type: string; source: string | null; productId: string | null; productName: string | null; metadata: unknown; createdAt: string; }

interface Stats {
  totals:      TotalRow[];
  daily:       DailyRow[];
  topProducts: ProductRow[];
  recent:      EventRow[];
}

/* ─── Helpers ─────────────────────────────────────────────── */
const LABELS: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  whatsapp_click:    { label: "Cliques WhatsApp", color: "#25D366", icon: MessageCircle },
  orcamento_submit:  { label: "Orçamentos enviados", color: "#e4003a", icon: FileText },
  assistencia_submit:{ label: "Solicitações AT", color: "#005691", icon: Wrench },
  product_view:      { label: "Visitas a produtos", color: "#6366f1", icon: Eye },
};

function makeBasicAuth(user: string, pass: string) {
  return "Basic " + btoa(`${user}:${pass}`);
}

/* ─── Mini SVG bar chart ──────────────────────────────────── */
function BarChart({ daily }: { daily: DailyRow[] }) {
  // Build last 14 days labels
  const days: string[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }

  // Aggregate counts per day (all types)
  const countByDay: Record<string, number> = {};
  days.forEach(d => (countByDay[d] = 0));
  daily.forEach(r => { if (countByDay[r.day] !== undefined) countByDay[r.day] += r.count; });

  const maxVal = Math.max(...days.map(d => countByDay[d]), 1);
  const W = 600; const H = 140; const barW = 32; const gap = 10;
  const totalW = days.length * (barW + gap) - gap;
  const offsetX = (W - totalW) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H + 30}`} className="w-full" style={{ maxHeight: 180 }}>
      {days.map((day, i) => {
        const val = countByDay[day];
        const barH = Math.max((val / maxVal) * H, val > 0 ? 4 : 2);
        const x = offsetX + i * (barW + gap);
        const y = H - barH;
        const label = day.slice(5); // MM-DD
        return (
          <g key={day}>
            <rect x={x} y={y} width={barW} height={barH} fill={val > 0 ? "#e4003a" : "#f3f4f6"} rx={4} />
            {val > 0 && (
              <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize={10} fill="#374151" fontWeight="bold">
                {val}
              </text>
            )}
            <text x={x + barW / 2} y={H + 18} textAnchor="middle" fontSize={9} fill="#9ca3af">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ─── Source badge ─────────────────────────────────────────── */
function sourceBadge(source: string | null) {
  if (!source) return null;
  const MAP: Record<string, string> = {
    float: "Botão flutuante",
    catalog_card: "Card catálogo",
    product_page: "Pág. produto",
    orcamento: "Pág. orçamento",
    assistencia: "Pág. assistência",
  };
  return MAP[source] ?? source;
}

/* ─── Format date ──────────────────────────────────────────── */
function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

/* ─── Main component ───────────────────────────────────────── */
export default function AdminPage() {
  const [authed, setAuthed]   = useState(false);
  const [user,   setUser]     = useState("");
  const [pass,   setPass]     = useState("");
  const [error,  setError]    = useState("");
  const [stats,  setStats]    = useState<Stats | null>(null);
  const [loading,setLoading]  = useState(false);
  const [tab,    setTab]      = useState<"overview" | "products" | "recent">("overview");

  const savedCreds = (): { user: string; pass: string } | null => {
    try {
      const raw = sessionStorage.getItem("admin_creds");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch { return null; }
  };

  const fetchStats = useCallback(async (u: string, p: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats", {
        headers: { Authorization: makeBasicAuth(u, p) },
      });
      if (!res.ok) { setAuthed(false); sessionStorage.removeItem("admin_creds"); return; }
      setStats(await res.json());
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-login from session
  useEffect(() => {
    const c = savedCreds();
    if (c) { setAuthed(true); fetchStats(c.user, c.pass); }
  }, [fetchStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats", {
        headers: { Authorization: makeBasicAuth(user, pass) },
      });
      if (!res.ok) { setError("Usuário ou senha incorretos."); return; }
      sessionStorage.setItem("admin_creds", JSON.stringify({ user, pass }));
      setAuthed(true);
      setStats(await res.json());
    } catch { setError("Erro de conexão. Tente novamente."); }
    finally { setLoading(false); }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_creds");
    setAuthed(false); setStats(null); setUser(""); setPass("");
  };

  const refresh = () => {
    const c = savedCreds();
    if (c) fetchStats(c.user, c.pass);
  };

  /* LOGIN */
  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow flex items-center justify-center py-16 px-4">
          <div className="bg-white border border-border rounded-2xl shadow-sm p-8 w-full max-w-sm">
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center mb-3">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Acesso de Colaborador</h1>
              <p className="text-xs text-muted-foreground mt-1">Área restrita — Makinasul</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Login</label>
                <Input
                  required
                  autoComplete="username"
                  value={user}
                  onChange={e => setUser(e.target.value)}
                  placeholder="Usuário"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Senha</label>
                <Input
                  required
                  type="password"
                  autoComplete="current-password"
                  value={pass}
                  onChange={e => setPass(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Verificando..." : "Entrar"}
              </Button>
            </form>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  /* DASHBOARD */
  const totalsMap: Record<string, number> = {};
  stats?.totals.forEach(r => { totalsMap[r.type] = r.count; });
  const totalAll = Object.values(totalsMap).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <BarChart2 className="w-6 h-6 text-primary" />
              Painel de Conversões
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">Últimos 30 dias · {totalAll} evento{totalAll !== 1 ? "s" : ""} registrado{totalAll !== 1 ? "s" : ""}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={refresh} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-1.5" />
              Sair
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Object.entries(LABELS).map(([type, { label, color, icon: Icon }]) => {
            const count = totalsMap[type] ?? 0;
            return (
              <div key={type} className="bg-white border border-border rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: color + "1a" }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                </div>
                <p className="text-3xl font-bold text-foreground">{count}</p>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-lg w-fit">
          {(["overview", "products", "recent"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${tab === t ? "bg-white shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t === "overview" ? "Gráfico" : t === "products" ? "Produtos" : "Eventos recentes"}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="bg-white border border-border rounded-xl shadow-sm p-6">
            <h2 className="text-base font-bold text-foreground mb-1 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Eventos por dia — últimos 14 dias
            </h2>
            <p className="text-xs text-muted-foreground mb-4">Todos os tipos de evento combinados</p>
            {stats && <BarChart daily={stats.daily} />}
          </div>
        )}

        {tab === "products" && (
          <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="text-base font-bold text-foreground">Produtos mais visitados</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Últimos 30 dias, ordenado por visualizações</p>
            </div>
            <div className="divide-y divide-border">
              {(stats?.topProducts.filter(p => p.productId) ?? []).length === 0 ? (
                <p className="px-6 py-8 text-sm text-muted-foreground text-center">Nenhum dado ainda.</p>
              ) : (
                stats?.topProducts.filter(p => p.productId).map((p, i) => (
                  <div key={p.productId ?? i} className="flex items-center justify-between px-6 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground w-5 text-right">{i + 1}</span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{p.productName ?? "—"}</p>
                        <p className="text-xs text-muted-foreground font-mono">{p.productId}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 rounded-full bg-primary/20 w-24 hidden sm:block">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${Math.round((p.count / (stats?.topProducts[0]?.count ?? 1)) * 100)}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-foreground w-8 text-right">{p.count}</span>
                      <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === "recent" && (
          <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="text-base font-bold text-foreground">Eventos recentes</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Últimos 50 eventos registrados</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-border">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Data</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Tipo</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Origem</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Produto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(stats?.recent ?? []).length === 0 ? (
                    <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">Nenhum evento ainda.</td></tr>
                  ) : (
                    stats?.recent.map(ev => {
                      const cfg = LABELS[ev.type];
                      const Icon = cfg?.icon ?? Eye;
                      return (
                        <tr key={ev.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-2.5 text-xs text-muted-foreground whitespace-nowrap">{fmtDate(ev.createdAt)}</td>
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                              <Icon className="w-3.5 h-3.5" style={{ color: cfg?.color }} />
                              {cfg?.label ?? ev.type}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">{sourceBadge(ev.source) ?? "—"}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">
                            {ev.productName ? <span>{ev.productName} <span className="font-mono">({ev.productId})</span></span> : "—"}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

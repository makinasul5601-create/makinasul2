import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Wrench, CheckCircle2, MessageCircle, Clock, Star, Shield, ChevronDown, ChevronUp } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { track } from "@/hooks/useTrack";

const SERVICOS = [
  {
    titulo: "Diagnóstico e Avaliação Gratuitos",
    desc: "Avaliação sem custo: identificamos a falha com precisão e informamos o orçamento antes de qualquer reparo.",
    icon: "🔍",
  },
  {
    titulo: "Troca de Peças Originais",
    desc: "Utilizamos exclusivamente peças originais Makita e Bosch — garantia de qualidade e durabilidade no reparo.",
    icon: "⚙️",
  },
  {
    titulo: "Manutenção Preventiva",
    desc: "Revisão completa para prolongar a vida útil da ferramenta e evitar paradas inesperadas em obra.",
    icon: "🛡️",
  },
  {
    titulo: "Serviço Autorizado em Garantia",
    desc: "Atendemos reparo dentro da garantia do fabricante sem custo adicional ao cliente.",
    icon: "✅",
  },
  {
    titulo: "Recondicionamento",
    desc: "Restauramos ferramentas com desgaste avançado para funcionamento como novas — ótimo custo-benefício.",
    icon: "🔄",
  },
  {
    titulo: "Ferramentas Elétricas e a Bateria",
    desc: "Atendemos toda a linha de ferramentas elétricas e a bateria das marcas Makita e Bosch Professional.",
    icon: "🔌",
  },
];

const FAQS = [
  {
    q: "Vocês atendem todas as linhas Makita e Bosch?",
    a: "Sim. Atendemos toda a linha de ferramentas elétricas e a bateria Makita e Bosch Professional, incluindo furadeiras, esmerilhadeiras, serras, marteletes, aspiradores, e equipamentos de jardim.",
  },
  {
    q: "Como funciona o reparo em garantia?",
    a: "Basta trazer a ferramenta com a nota fiscal de compra. Avaliamos se o defeito é coberto pela garantia do fabricante e realizamos o reparo sem custo adicional para o cliente.",
  },
  {
    q: "Qual o prazo para orçamento e reparo?",
    a: "O orçamento é feito em até 24 horas úteis após a chegada da ferramenta. O prazo de reparo varia conforme o tipo de serviço e disponibilidade de peças, mas a maioria dos reparos é concluída em 3 a 7 dias úteis.",
  },
  {
    q: "Posso enviar a ferramenta pelos Correios?",
    a: "Sim, aceitamos ferramentas enviadas via Correios ou transportadora. Entre em contato pelo WhatsApp antes de enviar para que possamos fornecer o endereço correto e as instruções de embalagem.",
  },
  {
    q: "Usam somente peças originais?",
    a: "Sim. Trabalhamos exclusivamente com peças originais Makita e Bosch, garantindo qualidade, encaixe perfeito e a validade da garantia da ferramenta.",
  },
  {
    q: "E se eu decidir não reparar?",
    a: "A avaliação é totalmente gratuita. Se optar por não reparar após o diagnóstico, devolvemos a ferramenta sem nenhum custo.",
  },
];

export default function AssistenciaPage() {
  useSEO({
    title: "Assistência Técnica Autorizada Makita e Bosch",
    description: "Assistência técnica autorizada Makita e Bosch em Porto Alegre. Reparos com peças originais, atendimento em garantia, manutenção preventiva e recondicionamento.",
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    ferramenta: "",
    defeito: "",
    garantia: "nao",
  });

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const linhas = [
      `*Solicitação de Assistência Técnica — Makinasul*`,
      ``,
      `👤 *Nome:* ${form.nome}`,
      `📱 *Telefone:* ${form.telefone}`,
      `🔧 *Ferramenta:* ${form.ferramenta}`,
      `⚠️ *Defeito relatado:* ${form.defeito}`,
      `🛡️ *Em garantia:* ${form.garantia === "sim" ? "Sim" : "Não"}`,
    ].join("\n");

    track("assistencia_submit", { source: "assistencia" });
    window.open(
      `https://wa.me/5551983433435?text=${encodeURIComponent(linhas)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-background">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <div className="bg-foreground text-white py-14 md:py-20">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-5">
              <Wrench className="w-4 h-4" />
              Assistência Técnica Autorizada
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
              Sua ferramenta com problema?<br className="hidden md:block" />
              <span className="text-primary">Resolvemos.</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg mb-8">
              Centro de assistência técnica autorizado pelas fabricantes Makita e Bosch.
              Atendemos em garantia e fora de garantia com peças 100% originais.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#solicitar">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white w-full sm:w-auto">
                  <Wrench className="w-5 h-5 mr-2" />
                  Solicitar serviço
                </Button>
              </a>
              <a
                href={`https://wa.me/5551983433435?text=${encodeURIComponent("Olá! Preciso de assistência técnica para uma ferramenta. Podem me ajudar?")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white border-b border-border">
          <div className="container mx-auto px-4 py-5 max-w-3xl">
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Star, text: "Autorizado Makita" },
                { icon: Star, text: "Autorizado Bosch" },
                { icon: Shield, text: "Peças Originais" },
                { icon: Clock, text: "Prazo Ágil" },
                { icon: CheckCircle2, text: "Garantia no Serviço" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Icon className="w-4 h-4 text-primary" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Serviços */}
        <div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">O que fazemos</h2>
          <p className="text-muted-foreground text-center mb-10">Serviços técnicos especializados com padrão de qualidade das fabricantes</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICOS.map((s) => (
              <div key={s.titulo} className="bg-white border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-bold text-foreground mb-2">{s.titulo}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div id="solicitar" className="bg-gray-50 border-y border-border py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Solicitar Assistência Técnica</h2>
              <p className="text-muted-foreground text-sm">
                Preencha abaixo e envie pelo WhatsApp. Retornamos em até 1 hora útil.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Nome <span className="text-primary">*</span>
                    </label>
                    <Input
                      required
                      placeholder="Seu nome"
                      value={form.nome}
                      onChange={e => update("nome", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Telefone / WhatsApp <span className="text-primary">*</span>
                    </label>
                    <Input
                      required
                      type="tel"
                      placeholder="(51) 9 0000-0000"
                      value={form.telefone}
                      onChange={e => update("telefone", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Ferramenta <span className="text-primary">*</span>
                  </label>
                  <Input
                    required
                    placeholder="Ex: Makita DHP482, Bosch GBH 2-26, etc."
                    value={form.ferramenta}
                    onChange={e => update("ferramenta", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Defeito relatado <span className="text-primary">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Descreva o problema: barulho estranho, não liga, travou, etc."
                    value={form.defeito}
                    onChange={e => update("defeito", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    A ferramenta está em garantia?
                  </label>
                  <div className="flex gap-4">
                    {["sim", "nao", "nao-sei"].map((val) => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="garantia"
                          value={val}
                          checked={form.garantia === val}
                          onChange={() => update("garantia", val)}
                          className="accent-primary"
                        />
                        <span className="text-sm text-foreground capitalize">
                          {val === "sim" ? "Sim" : val === "nao" ? "Não" : "Não sei"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-base shadow-md"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Enviar solicitação pelo WhatsApp
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="container mx-auto px-4 py-12 md:py-16 max-w-2xl">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white border border-border rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-foreground text-sm md:text-base pr-4">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

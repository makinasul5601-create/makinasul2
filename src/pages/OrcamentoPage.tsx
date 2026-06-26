import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, CheckCircle2, FileText, Clock, Shield } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { track } from "@/hooks/useTrack";

export default function OrcamentoPage() {
  useSEO({
    title: "Solicitar Orçamento",
    description: "Solicite um orçamento personalizado para ferramentas Makita e Bosch. Atendimento rápido pelo WhatsApp para profissionais, indústrias e empresas.",
  });

  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    telefone: "",
    email: "",
    produtos: "",
    quantidade: "",
    mensagem: "",
  });

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const linhas = [
      `*Solicitação de Orçamento — Makinasul*`,
      ``,
      `👤 *Nome:* ${form.nome}`,
      form.empresa ? `🏢 *Empresa:* ${form.empresa}` : "",
      `📱 *Telefone:* ${form.telefone}`,
      form.email ? `📧 *E-mail:* ${form.email}` : "",
      ``,
      `🔧 *Produtos de interesse:*`,
      form.produtos,
      form.quantidade ? `📦 *Quantidade estimada:* ${form.quantidade}` : "",
      form.mensagem ? `\n💬 *Observações:*\n${form.mensagem}` : "",
    ].filter(Boolean).join("\n");

    track("orcamento_submit", { source: "orcamento" });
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
        <div className="bg-foreground text-white py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-5">
              <FileText className="w-4 h-4" />
              Orçamento Personalizado
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Solicite seu orçamento<br />sem compromisso
            </h1>
            <p className="text-gray-300 text-base md:text-lg">
              Preencha o formulário abaixo e receba uma proposta personalizada via WhatsApp.
              Atendemos profissionais, indústrias, construtoras e empresas.
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white border-b border-border">
          <div className="container mx-auto px-4 py-6 max-w-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              {[
                { icon: Clock, title: "Resposta rápida", desc: "Retorno em até 1 hora útil" },
                { icon: Shield, title: "Sem compromisso", desc: "Orçamento 100% gratuito" },
                { icon: CheckCircle2, title: "Preço especial", desc: "Condições para volumes" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex flex-col items-center gap-2 py-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-semibold text-sm text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="container mx-auto px-4 py-10 md:py-14 max-w-2xl">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Nome completo <span className="text-primary">*</span>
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
                    Empresa / Organização
                  </label>
                  <Input
                    placeholder="Nome da empresa (opcional)"
                    value={form.empresa}
                    onChange={e => update("empresa", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    WhatsApp / Telefone <span className="text-primary">*</span>
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="(51) 9 0000-0000"
                    value={form.telefone}
                    onChange={e => update("telefone", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    E-mail
                  </label>
                  <Input
                    type="email"
                    placeholder="seu@email.com (opcional)"
                    value={form.email}
                    onChange={e => update("email", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Produtos de interesse <span className="text-primary">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Liste os produtos que deseja cotar. Ex: DHP482 — Furadeira 18V, GAL 18V-40 — Carregador..."
                  value={form.produtos}
                  onChange={e => update("produtos", e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Quantidade estimada
                </label>
                <Input
                  placeholder="Ex: 5 unidades, pedido mensal, etc."
                  value={form.quantidade}
                  onChange={e => update("quantidade", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Observações adicionais
                </label>
                <textarea
                  rows={3}
                  placeholder="Prazo necessário, condições de pagamento, alguma dúvida específica..."
                  value={form.mensagem}
                  onChange={e => update("mensagem", e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                />
              </div>

              <div className="pt-2 space-y-3">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-base h-13 shadow-md"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Enviar orçamento pelo WhatsApp
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Ao clicar, você será direcionado para o WhatsApp com as informações preenchidas.
                </p>
              </div>
            </form>
          </div>

          {/* Alternative contact */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">Prefere falar diretamente?</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="tel:+5551991353737" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                (51) 99135-3737
              </a>
              <span className="hidden sm:block text-gray-300">|</span>
              <a href="tel:+5551983433435" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                (51) 98343-3435
              </a>
              <span className="hidden sm:block text-gray-300">|</span>
              <a href="mailto:atendimento@makinasul.com.br" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                atendimento@makinasul.com.br
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

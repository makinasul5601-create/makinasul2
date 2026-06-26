import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import logoMakinasul from "@assets/WhatsApp Image 2026-06-16 at 12.52.15.jpeg";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Av.+Sertório+5601+Porto+Alegre+RS";

const HORARIOS = [
  { dias: "Seg – Qui", horas: "08:00 – 18:00" },
  { dias: "Sexta",     horas: "08:00 – 17:00" },
  { dias: "Sábado",    horas: "Fechado" },
  { dias: "Domingo",   horas: "Fechado" },
];

export function Footer() {
  return (
    <footer className="bg-[#111] text-gray-300 py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <img
              src={logoMakinasul}
              alt="Makinasul"
              className="h-12 w-auto mb-5"
            />
            <p className="text-sm leading-relaxed">
              Distribuidor, Revendedor e Assistência Técnica Autorizada. Soluções completas para profissionais, indústrias e empresas que dependem de ferramentas de alto desempenho.
            </p>
            <p className="text-xs mt-3 text-gray-500">CNPJ: 29.211.229/0001-57</p>
            <div className="flex gap-3 mt-4">
              <Link href="/assistencia" className="text-xs text-gray-400 hover:text-white underline transition-colors">
                Assistência Técnica
              </Link>
              <Link href="/orcamento" className="text-xs text-gray-400 hover:text-white underline transition-colors">
                Solicitar Orçamento
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-base font-semibold mb-5">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="w-4 h-4 mr-3 text-primary shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+5551991353737" className="block text-sm hover:text-white transition-colors">(51) 99135-3737</a>
                  <a href="tel:+5551983433435" className="block text-sm hover:text-white transition-colors">(51) 98343-3435</a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-primary shrink-0" />
                <a href="mailto:atendimento@makinasul.com.br" className="text-sm hover:text-white transition-colors break-all">
                  atendimento@makinasul.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white text-base font-semibold mb-5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Horário de Atendimento
            </h3>
            <ul className="space-y-2">
              {HORARIOS.map(({ dias, horas }) => (
                <li key={dias} className="flex justify-between text-sm">
                  <span className="text-gray-400">{dias}</span>
                  <span className={horas === "Fechado" ? "text-gray-600" : "text-gray-200 font-medium"}>{horas}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-white text-base font-semibold mb-5">Localização</h3>
            <div className="flex items-start mb-3">
              <MapPin className="w-4 h-4 mr-3 text-primary shrink-0 mt-0.5" />
              <span className="text-sm leading-relaxed">
                Av. Sertório, 5601<br />
                Jardim Lindóia<br />
                Porto Alegre – RS<br />
                CEP: 91060-591
              </span>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors border border-primary/30 hover:border-primary/60 rounded-full px-3 py-1.5"
            >
              <ExternalLink className="w-3 h-3" />
              Abrir no Google Maps
            </a>
          </div>

        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 text-xs text-center text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} Makinasul. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/assistencia" className="hover:text-gray-400 transition-colors">Assistência Técnica</Link>
            <Link href="/orcamento" className="hover:text-gray-400 transition-colors">Orçamento</Link>
            <Link href="/comparar" className="hover:text-gray-400 transition-colors">Comparar Produtos</Link>
            <a href="/crm/" className="text-gray-800 hover:text-gray-600 transition-colors">Colaborador</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
}

const SITE_NAME = "Makinasul";
const DEFAULT_DESC = "Distribuidor, Revendedor e Assistência Técnica Autorizada Makita e Bosch em Porto Alegre. Soluções completas para profissionais, indústrias e empresas.";
const DEFAULT_IMAGE = "/og-image.jpg";
const SITE_URL = "https://makinasul.com.br";

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSEO({ title, description = DEFAULT_DESC, image = DEFAULT_IMAGE }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    setMeta("description", description);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:image", image, "property");
    setMeta("og:site_name", SITE_NAME, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:url", SITE_URL + window.location.pathname, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
  }, [title, description, image]);
}

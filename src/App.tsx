import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import HomePage from "@/pages/HomePage";
import CatalogPage from "@/pages/CatalogPage";
import ProductPage from "@/pages/ProductPage";
import OrcamentoPage from "@/pages/OrcamentoPage";
import AssistenciaPage from "@/pages/AssistenciaPage";
import ComparePage from "@/pages/ComparePage";
import AdminPage from "@/pages/AdminPage";

import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CompareBar } from "@/components/CompareBar";
import { CompareProvider } from "@/contexts/CompareContext";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/"           component={HomePage} />
      <Route path="/catalogo"   component={CatalogPage} />
      <Route path="/produto/:id" component={ProductPage} />
      <Route path="/orcamento"  component={OrcamentoPage} />
      <Route path="/assistencia" component={AssistenciaPage} />
      <Route path="/comparar"   component={ComparePage} />
      <Route path="/admin"      component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CompareProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
            <WhatsAppFloat />
            <CompareBar />
          </WouterRouter>
        </CompareProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

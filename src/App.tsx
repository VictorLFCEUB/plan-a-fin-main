import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Revenue from "./pages/Revenue";
import Expenses from "./pages/Expenses";
import Clients from "./pages/Clients";
import Assets from "./pages/Assets";
import StrategicPlanning from "./pages/StrategicPlanning";
import TaxPlanning from "./pages/TaxPlanning";
import Consulting from "./pages/Consulting";
import CompanyOpening from "./pages/CompanyOpening";
import NotFound from "./pages/NotFound";
import FinancialOverview from "./pages/features/FinancialOverview";
import ClientManagement from "./pages/features/ClientManagement";
import AssetControl from "./pages/features/AssetControl";
import StrategicPlanningFeature from "./pages/features/StrategicPlanningFeature";
import TaxPlanningFeature from "./pages/features/TaxPlanningFeature";
import Security from "./pages/features/Security";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/revenue" element={<Revenue />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/strategic-planning" element={<StrategicPlanning />} />
          <Route path="/tax-planning" element={<TaxPlanning />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/company-opening" element={<CompanyOpening />} />
          <Route path="/feature/financial-overview" element={<FinancialOverview />} />
          <Route path="/feature/client-management" element={<ClientManagement />} />
          <Route path="/feature/asset-control" element={<AssetControl />} />
          <Route path="/feature/strategic-planning" element={<StrategicPlanningFeature />} />
          <Route path="/feature/tax-planning" element={<TaxPlanningFeature />} />
          <Route path="/feature/security" element={<Security />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { EWasteProvider } from "@/contexts/EWasteContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginForm from "@/components/LoginForm";
import DashboardLayout from "@/components/DashboardLayout";

const queryClient = new QueryClient();

const AppContent = () => {
  const { user } = useAuth();

  if (user) {
    return <DashboardLayout />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <EWasteProvider>
          <Toaster />
          <Sonner />
          <AppContent />
        </EWasteProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Tours from "./pages/Tours";
import Login from "./pages/Login";
import Register from "./pages/Register";
import GuideDashboard from "./pages/GuideDashboard";
import GuideTours from "./pages/Dashboard/Tours";
import NewTour from "./pages/Dashboard/NewTour";
import EditTour from "./pages/Dashboard/EditTour";
import GuideCalendar from "./pages/Dashboard/Calendar";
import GuideEarnings from "./pages/Dashboard/Earnings";
import GuideReviews from "./pages/Dashboard/Reviews";
import GuideSettings from "./pages/Dashboard/Settings";
import Guides from "./pages/Guides";
import About from "./pages/About";
import AdminDashboard from "./pages/AdminDashboard";
import TourDetail from "./pages/TourDetail";
import Checkout from "./pages/Checkout";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./contexts/AuthContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/guide/dashboard" element={<GuideDashboard />} />
            <Route path="/guide/tours" element={<GuideTours />} />
            <Route path="/guide/tours/new" element={<NewTour />} />
            <Route path="/guide/tours/edit/:id" element={<EditTour />} />
            <Route path="/guide/calendar" element={<GuideCalendar />} />
            <Route path="/guide/earnings" element={<GuideEarnings />} />
            <Route path="/guide/reviews" element={<GuideReviews />} />
            <Route path="/guide/settings" element={<GuideSettings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/tour/:id" element={<TourDetail />} />
            <Route path="/checkout/:id" element={<Checkout />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

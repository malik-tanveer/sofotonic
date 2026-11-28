import { Suspense } from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { LoadingState } from "./components/LoadingState";
import AdminGuard from "./components/admin/AdminGuard";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import GetStarted from "./pages/GetStarted";
import Help from "./pages/Help";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminInquiries from "./pages/admin/AdminInquiries";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminProjectForm from "./pages/admin/AdminProjectForm";
import AdminServices from "./pages/admin/AdminServices";
import AdminServiceForm from "./pages/admin/AdminServiceForm";
import AdminFooter from "./pages/admin/AdminFooter";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col theme-bg theme-text transition-colors duration-200">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Suspense fallback={<LoadingState />}>
        <Routes>
          {/* Admin Routes (independent dashboard layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<AdminGuard />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/inquiries" element={<AdminInquiries />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/projects/new" element={<AdminProjectForm />} />
            <Route path="/admin/projects/edit/:id" element={<AdminProjectForm />} />
            <Route path="/admin/services" element={<AdminServices />} />
            <Route path="/admin/services/new" element={<AdminServiceForm />} />
            <Route path="/admin/services/edit/:id" element={<AdminServiceForm />} />
            <Route path="/admin/footer" element={<AdminFooter />} />
          </Route>

          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />

            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/started" element={<GetStarted />} />
            <Route path="/help" element={<Help />} />

            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
            <Route path="/cookie-policy" element={<LegalPage type="cookies" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  );
}

export default App;

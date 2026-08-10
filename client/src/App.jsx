import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import FleetPage from './pages/FleetPage';
import Outstation from './pages/Outstation';
import Contact from './pages/Contact';
import Confirmation from './pages/Confirmation';
import RoutePage from './pages/RoutePage';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/common/ScrollToTop';
import AdminRoot from './admin/context/AdminRoot';
import ProtectedRoute from './admin/components/ProtectedRoute';
import AdminLayout from './admin/layout/AdminLayout';
import AdminLogin from './admin/pages/Login';
import AdminBookings from './admin/pages/Bookings';
import AdminVehicleRates from './admin/pages/VehicleRates';
import AdminRoutes from './admin/pages/Routes';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/fleet" element={<FleetPage />} />
          <Route path="/outstation" element={<Outstation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/confirmation/:id" element={<Confirmation />} />
          <Route path="/:slug" element={<RoutePage />} />
        </Route>

        <Route element={<AdminRoot />}>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminBookings />} />
              <Route path="/admin/vehicle-rates" element={<AdminVehicleRates />} />
              <Route path="/admin/routes" element={<AdminRoutes />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;

import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/HomeCompliance.jsx';
import ComplianceHub from './pages/ComplianceHub.jsx';
import CompliancePage from './pages/CompliancePage.jsx';
import Services from './pages/ServicesPage.jsx';
import ServicePage from './pages/ServiceDetail.jsx';
import Industries from './pages/Industries.jsx';
import About from './pages/AboutPage.jsx';
import Contact from './pages/Contact.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/aml-compliance" element={<ComplianceHub />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/compliance/:slug" element={<CompliancePage />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

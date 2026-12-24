import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import ServicePage from './pages/ServicePage';
import IndustriesPage from './pages/IndustriesPage';
import ApproachPage from './pages/ApproachPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Demo from './pages/Demo';

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/ai-agents" element={<ServicePage slug="ai-agents" />} />
        <Route
          path="/services/workflow-automation"
          element={<ServicePage slug="workflow-automation" />}
        />
        <Route path="/services/crm-automation" element={<ServicePage slug="crm-automation" />} />
        <Route
          path="/services/customer-experience-automation"
          element={<ServicePage slug="customer-experience-automation" />}
        />
        <Route
          path="/services/customer-support-automation"
          element={<Navigate to="/services/customer-experience-automation" replace />}
        />
        <Route
          path="/services/custom-ai-engineering"
          element={<ServicePage slug="custom-ai-engineering" />}
        />
        <Route
          path="/services/custom-engineering"
          element={<Navigate to="/services/custom-ai-engineering" replace />}
        />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/approach" element={<ApproachPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

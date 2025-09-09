import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';
import { UserDataProvider } from '@/contexts/UserDataContext';
import LandingPage from '@/pages/LandingPage';
import AuthPage from '@/pages/AuthPage';
import InitialDataForm from '@/pages/InitialDataForm';
import PersonalizedRoutine from '@/pages/PersonalizedRoutine';
import NutritionCatalog from '@/pages/NutritionCatalog';
import SubscriptionPlans from '@/pages/SubscriptionPlans';
import Dashboard from '@/pages/Dashboard';
import ProtectedRoute from '@/components/ProtectedRoute';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <>
      <Helmet>
        <title>FitCore - Tu Transformación Fitness Personalizada</title>
        <meta name="description" content="Descubre rutinas personalizadas, nutrición especializada y seguimiento profesional. Transforma tu cuerpo con FitCore, la plataforma fitness más completa." />
        <meta property="og:title" content="FitCore - Tu Transformación Fitness Personalizada" />
        <meta property="og:description" content="Descubre rutinas personalizadas, nutrición especializada y seguimiento profesional. Transforma tu cuerpo con FitCore, la plataforma fitness más completa." />
      </Helmet>
      
      <AuthProvider>
        <UserDataProvider>
          <Router>
            <div className="min-h-screen bg-background">
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route 
                    path="/initial-data" 
                    element={
                      <ProtectedRoute>
                        <InitialDataForm />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/routine" 
                    element={
                      <ProtectedRoute>
                        <PersonalizedRoutine />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/nutrition" 
                    element={
                      <ProtectedRoute>
                        <NutritionCatalog />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/plans" 
                    element={
                      <ProtectedRoute>
                        <SubscriptionPlans />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/dashboard" 
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } 
                  />
                </Routes>
              </AnimatePresence>
              <Toaster />
            </div>
          </Router>
        </UserDataProvider>
      </AuthProvider>
    </>
  );
}

export default App;
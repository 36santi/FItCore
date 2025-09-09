import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUserData } from '@/contexts/UserDataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { User, TrendingUp, Apple, Dumbbell, BarChart3, Settings, LogOut } from 'lucide-react';
import OverviewTab from '@/components/dashboard/OverviewTab';
import RoutineTab from '@/components/dashboard/RoutineTab';
import NutritionTab from '@/components/dashboard/NutritionTab';
import ProgressTab from '@/components/dashboard/ProgressTab';
import ProfileTab from '@/components/dashboard/ProfileTab';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [progressData, setProgressData] = useState([]);
  
  const { user, logout } = useAuth();
  const { userData, routine, nutritionPlan, subscription, progress } = useUserData();
  const { toast } = useToast();

  useEffect(() => {
    if (progress.length === 0 && userData) {
      const simulatedProgress = generateSimulatedProgress(userData);
      setProgressData(simulatedProgress);
    } else {
      setProgressData(progress);
    }
  }, [progress, userData]);

  const generateSimulatedProgress = (data) => {
    const baseWeight = parseFloat(data.weight);
    const goal = data.goal;
    
    const simData = [];
    for (let i = 0; i < 8; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (7 * (7 - i)));
      
      let weight = baseWeight;
      if (goal === 'bajar_peso') weight -= (i * 0.5);
      else if (goal === 'ganar_musculo') weight += (i * 0.3);
      
      simData.push({
        date: date.toISOString(),
        weight: Math.round(weight * 10) / 10,
        bodyFat: Math.max(10, 20 - (i * 0.5)),
        muscle: Math.min(50, 35 + (i * 0.3))
      });
    }
    return simData;
  };

  const handleAddProgress = () => {
    toast({
      title: "🚧 Agregar Progreso",
      description: "Esta función no está implementada aún—¡pero no te preocupes! Puedes solicitarla en tu próximo prompt! 🚀",
    });
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión exitosamente.",
    });
  };

  const tabs = [
    { id: 'overview', label: 'Resumen', icon: BarChart3 },
    { id: 'routine', label: 'Mi Rutina', icon: Dumbbell },
    { id: 'nutrition', label: 'Nutrición', icon: Apple },
    { id: 'progress', label: 'Progreso', icon: TrendingUp },
    { id: 'profile', label: 'Perfil', icon: User }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab userData={userData} progressData={progressData} nutritionPlan={nutritionPlan} subscription={subscription} />;
      case 'routine':
        return <RoutineTab routine={routine} />;
      case 'nutrition':
        return <NutritionTab nutritionPlan={nutritionPlan} />;
      case 'progress':
        return <ProgressTab progressData={progressData} userData={userData} handleAddProgress={handleAddProgress} />;
      case 'profile':
        return <ProfileTab user={user} userData={userData} subscription={subscription} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Dumbbell className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-foreground">FitCore Dashboard</h1>
                <p className="text-sm text-muted-foreground">Bienvenido, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" onClick={() => toast({ title: "🚧 Configuración", description: "Esta función no está implementada aún—¡pero no te preocupes! Puedes solicitarla en tu próximo prompt! 🚀" })}>
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="text-destructive-foreground hover:bg-destructive/80 hover:text-destructive-foreground">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <Card className="bg-card border-none sticky top-24">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const IconComponent = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium ${
                          activeTab === tab.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </aside>

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

const AnimatePresence = motion.AnimatePresence;

export default Dashboard;
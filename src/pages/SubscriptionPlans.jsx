import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserData } from '@/contexts/UserDataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Crown, Star, Zap, Check, ArrowRight, CreditCard, User, BarChart, Activity, Target } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';

const SubscriptionPlans = () => {
  const [selectedPlanId, setSelectedPlanId] = useState('premium');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { saveSubscription } = useUserData();
  const { toast } = useToast();

  const plans = [
    { id: 'basic', name: 'Básico', price: 29.99, icon: Star, features: ['Rutina personalizada', 'Catálogo nutricional', 'Seguimiento bimestral', 'Soporte por email'] },
    { id: 'premium', name: 'Premium', price: 49.99, icon: Crown, popular: true, features: ['Todo del Plan Básico', 'Rutinas avanzadas', 'Seguimiento mensual', 'Comunidad exclusiva', 'Soporte prioritario'] },
    { id: 'elite', name: 'Elite', price: 79.99, icon: Zap, features: ['Todo del Plan Premium', 'Nutricionista personal', 'Seguimiento semanal', 'Análisis corporal', 'Consultas 1-a-1'] }
  ];

  const handleSelectPlan = async () => {
    setLoading(true);
    const plan = plans.find(p => p.id === selectedPlanId);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const subscriptionData = {
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        features: plan.features,
        startDate: new Date().toISOString(),
        status: 'active'
      };

      saveSubscription(subscriptionData);
      
      toast({
        title: "¡Suscripción activada!",
        description: `Bienvenido al Plan ${plan.name}. Tu dashboard está listo.`,
      });

      navigate('/dashboard');
    } catch (error) {
      toast({ title: "Error en la suscripción", description: "Hubo un problema. Inténtalo de nuevo.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, name: 'Registro', icon: <User /> },
    { id: 2, name: 'Datos', icon: <BarChart /> },
    { id: 3, name: 'Rutina', icon: <Activity /> },
    { id: 4, name: 'Plan', icon: <Target /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <StepIndicator steps={steps} currentStep={4} />
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Elige Tu Plan FitCore</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Activa tu plan para acceder a tu dashboard y comenzar tu transformación.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid lg:grid-cols-3 gap-8 mb-12">
            {plans.map((plan) => {
              const IconComponent = plan.icon;
              const isSelected = selectedPlanId === plan.id;
              
              return (
                <div key={plan.id} className="relative" onClick={() => setSelectedPlanId(plan.id)}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">MÁS POPULAR</span>
                    </div>
                  )}
                  <Card className={`bg-card border-2 cursor-pointer h-full flex flex-col ${isSelected ? 'border-primary' : 'border-border'} transition-all duration-300`}>
                    <CardHeader className="text-center pb-4">
                      <div className="flex justify-center mb-4">
                        <div className={`w-16 h-16 bg-secondary rounded-full flex items-center justify-center`}>
                          <IconComponent className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-muted-foreground'} transition-colors`} />
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                      <div className="mt-2">
                        <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                        <span className="text-muted-foreground">/mes</span>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 flex-grow flex flex-col">
                      <div className="space-y-3 mb-8 flex-grow">
                        {plan.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start">
                            <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-1" />
                            <span className="text-muted-foreground text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center">
            <Button onClick={handleSelectPlan} disabled={loading} size="lg" className="w-full max-w-sm mx-auto">
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Procesando...
                </div>
              ) : (
                <>
                  <CreditCard className="w-5 h-5 mr-2" />
                  Activar Plan {plans.find(p => p.id === selectedPlanId)?.name}
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
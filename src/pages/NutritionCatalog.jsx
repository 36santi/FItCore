import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserData } from '@/contexts/UserDataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Apple, Calculator, Calendar, ArrowRight, TrendingUp, User, BarChart, Activity, Target } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';
import NutritionSummary from '@/components/nutrition/NutritionSummary';
import MealCard from '@/components/nutrition/MealCard';
import { generateNutritionPlan } from '@/lib/fitness';

const NutritionCatalog = () => {
  const [nutritionPlan, setNutritionPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { userData, saveNutritionPlan } = useUserData();
  const { toast } = useToast();

  useEffect(() => {
    if (!userData) {
      navigate('/initial-data');
      return;
    }

    setTimeout(() => {
      const generatedPlan = generateNutritionPlan(userData);
      setNutritionPlan(generatedPlan);
      saveNutritionPlan(generatedPlan);
      setLoading(false);
    }, 1500);
  }, [userData, navigate, saveNutritionPlan]);

  const handleCalorieCalculator = () => {
    toast({
      title: "🚧 Calculadora de Calorías",
      description: "Esta función no está implementada aún—¡pero no te preocupes! Puedes solicitarla en tu próximo prompt! 🚀",
    });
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

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <Apple className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold mb-2 text-foreground">Creando tu plan nutricional...</h2>
          <p className="text-muted-foreground">Calculando tus necesidades calóricas y macronutrientes.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <StepIndicator steps={steps} currentStep={3} />
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Tu Plan Nutricional</h1>
            <p className="text-lg text-muted-foreground">Alimentación inteligente para potenciar tus resultados.</p>
          </motion.div>

          {nutritionPlan && (
            <>
              <motion.div variants={itemVariants}>
                <NutritionSummary plan={nutritionPlan} />
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="bg-card border-border mb-8">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center"><Apple className="w-5 h-5 mr-2 text-primary" />Comidas Recomendadas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {nutritionPlan.meals.map((meal, index) => (
                        <MealCard key={meal.id} meal={meal} index={index} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <motion.div variants={itemVariants}>
                  <Card className="bg-card border-border h-full card-hover">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center"><Calendar className="w-5 h-5 mr-2 text-primary" />Seguimiento Bimestral</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">Tu progreso será evaluado por un profesional para ajustar tu plan.</p>
                      <h4 className="font-semibold mb-2 text-foreground">Próxima Evaluación:</h4>
                      <p className="text-primary mb-4 font-medium">
                        {new Date(nutritionPlan.bimonthlyTracking.nextReview).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {nutritionPlan.bimonthlyTracking.goals.map((goal, index) => (
                          <li key={index} className="flex items-center"><TrendingUp className="w-4 h-4 text-primary mr-2" />{goal}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="bg-card border-border h-full card-hover">
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center"><Calculator className="w-5 h-5 mr-2 text-primary" />Calculadora de Calorías</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">Registra comidas fuera de tu plan y el sistema ajustará tus recomendaciones.</p>
                      <Button onClick={handleCalorieCalculator} variant="secondary" className="w-full">
                        <Calculator className="w-5 h-5 mr-2" />
                        Abrir Calculadora
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              <motion.div variants={itemVariants} className="text-center">
                <Button onClick={() => navigate('/plans')} size="lg">
                  Ver Planes de Suscripción <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default NutritionCatalog;
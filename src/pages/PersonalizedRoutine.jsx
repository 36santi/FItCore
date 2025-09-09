import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserData } from '@/contexts/UserDataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Clock, Target, AlertCircle, ArrowRight, Play, CheckCircle, User, BarChart, Activity } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';
import { generatePersonalizedRoutine } from '@/lib/fitness';

const PersonalizedRoutine = () => {
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { userData, saveRoutine } = useUserData();

  useEffect(() => {
    if (!userData) {
      navigate('/initial-data');
      return;
    }

    setTimeout(() => {
      const generatedRoutine = generatePersonalizedRoutine(userData);
      setRoutine(generatedRoutine);
      saveRoutine(generatedRoutine);
      setLoading(false);
    }, 1500);
  }, [userData, navigate, saveRoutine]);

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
          <Dumbbell className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold mb-2 text-foreground">Creando tu rutina personalizada...</h2>
          <p className="text-muted-foreground">Nuestro algoritmo está analizando tus datos.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <StepIndicator steps={steps} currentStep={3} />
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Tu Rutina Personalizada</h1>
            <p className="text-lg text-muted-foreground">Diseñada para tus objetivos y condición física.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card border-border card-hover"><CardContent className="p-6 text-center"><Target className="w-8 h-8 text-primary mx-auto mb-3" /><h3 className="font-bold text-lg mb-1">Tipo de Rutina</h3><p className="text-foreground font-semibold">{routine.type}</p></CardContent></Card>
            <Card className="bg-card border-border card-hover"><CardContent className="p-6 text-center"><Clock className="w-8 h-8 text-primary mx-auto mb-3" /><h3 className="font-bold text-lg mb-1">Frecuencia</h3><p className="text-foreground font-semibold">{routine.frequency}</p></CardContent></Card>
            <Card className="bg-card border-border card-hover"><CardContent className="p-6 text-center"><Dumbbell className="w-8 h-8 text-primary mx-auto mb-3" /><h3 className="font-bold text-lg mb-1">Intensidad</h3><p className="text-foreground font-semibold">{routine.intensity}</p></CardContent></Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border mb-8">
              <CardHeader><CardTitle className="text-xl flex items-center"><Play className="w-5 h-5 mr-2 text-primary" />Ejercicios Recomendados</CardTitle><CardDescription>Sigue estos ejercicios para alcanzar tus objetivos de forma segura y efectiva.</CardDescription></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {routine.exercises.map((exercise, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} className="flex items-center p-4 bg-background rounded-lg border border-border">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mr-4">{index + 1}</div>
                      <div className="flex-1"><h4 className="font-bold text-lg text-foreground">{exercise.name}</h4><p className="text-muted-foreground text-sm mb-1">{exercise.description}</p><div className="flex gap-4 text-sm"><span className="text-primary font-medium">📊 {exercise.sets}</span><span className="text-primary font-medium">⏱️ {exercise.duration}</span></div></div>
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {routine.recommendations.length > 0 && (
            <motion.div variants={itemVariants} className="mb-8">
              <Card className="bg-card border-border"><CardHeader><CardTitle className="text-xl flex items-center text-primary"><AlertCircle className="w-5 h-5 mr-2" />Recomendaciones Importantes</CardTitle></CardHeader><CardContent><ul className="space-y-3 list-disc list-inside text-foreground">{routine.recommendations.map((rec, index) => (<li key={index}>{rec}</li>))}</ul></CardContent></Card>
            </motion.div>
          )}

          <motion.div variants={itemVariants} className="text-center">
            <Button onClick={() => navigate('/nutrition')} size="lg">Ver Mi Plan Nutricional <ArrowRight className="ml-2 w-5 h-5" /></Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PersonalizedRoutine;
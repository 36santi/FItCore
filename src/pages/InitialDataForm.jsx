import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUserData } from '@/contexts/UserDataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectItem } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { User, Target, Heart, ArrowRight, Activity, BarChart } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';

const InitialDataForm = () => {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: '',
    goal: '',
    healthConditions: '',
    activityLevel: '',
    experience: ''
  });

  const navigate = useNavigate();
  const { saveUserData } = useUserData();
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.height || !formData.weight || !formData.age || !formData.gender || !formData.goal) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos obligatorios.",
        variant: "destructive",
      });
      return;
    }

    saveUserData(formData);
    toast({
      title: "¡Datos guardados!",
      description: "Generando tu rutina personalizada...",
    });
    navigate('/routine');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const steps = [
    { id: 1, name: 'Registro', icon: <User /> },
    { id: 2, name: 'Datos', icon: <BarChart /> },
    { id: 3, name: 'Rutina', icon: <Activity /> },
    { id: 4, name: 'Plan', icon: <Target /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="container mx-auto max-w-3xl">
        <StepIndicator steps={steps} currentStep={2} />
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Cuéntanos sobre ti</h1>
            <p className="text-lg text-muted-foreground">Esta información nos ayudará a crear tu plan perfecto.</p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Datos Iniciales</CardTitle>
                <CardDescription className="text-center">Completa tu perfil para obtener recomendaciones precisas.</CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary flex items-center"><User className="w-5 h-5 mr-2" />Información Física</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2"><Label htmlFor="height">Altura (cm) *</Label><Input id="height" name="height" type="number" placeholder="170" value={formData.height} onChange={handleInputChange} required /></div>
                      <div className="space-y-2"><Label htmlFor="weight">Peso (kg) *</Label><Input id="weight" name="weight" type="number" placeholder="70" value={formData.weight} onChange={handleInputChange} required /></div>
                      <div className="space-y-2"><Label htmlFor="age">Edad *</Label><Input id="age" name="age" type="number" placeholder="25" value={formData.age} onChange={handleInputChange} required /></div>
                    </div>
                    <div className="space-y-2"><Label>Género *</Label><Select value={formData.gender} onValueChange={(v) => handleSelectChange('gender', v)} placeholder="Selecciona tu género"><SelectItem value="masculino">Masculino</SelectItem><SelectItem value="femenino">Femenino</SelectItem><SelectItem value="otro">Otro</SelectItem></Select></div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary flex items-center"><Target className="w-5 h-5 mr-2" />Objetivos</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2 md:col-span-1"><Label>Objetivo principal *</Label><Select value={formData.goal} onValueChange={(v) => handleSelectChange('goal', v)} placeholder="Selecciona tu objetivo"><SelectItem value="bajar_peso">Bajar de peso</SelectItem><SelectItem value="ganar_musculo">Ganar músculo</SelectItem><SelectItem value="mantener">Mantener</SelectItem><SelectItem value="tonificar">Tonificar</SelectItem><SelectItem value="resistencia">Resistencia</SelectItem></Select></div>
                      <div className="space-y-2 md:col-span-1"><Label>Nivel de actividad</Label><Select value={formData.activityLevel} onValueChange={(v) => handleSelectChange('activityLevel', v)} placeholder="Tu actividad"><SelectItem value="sedentario">Sedentario</SelectItem><SelectItem value="ligero">Ligero</SelectItem><SelectItem value="moderado">Moderado</SelectItem><SelectItem value="activo">Activo</SelectItem><SelectItem value="muy_activo">Muy activo</SelectItem></Select></div>
                      <div className="space-y-2 md:col-span-1"><Label>Experiencia</Label><Select value={formData.experience} onValueChange={(v) => handleSelectChange('experience', v)} placeholder="Tu experiencia"><SelectItem value="principiante">Principiante</SelectItem><SelectItem value="intermedio">Intermedio</SelectItem><SelectItem value="avanzado">Avanzado</SelectItem></Select></div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary flex items-center"><Heart className="w-5 h-5 mr-2" />Estado de Salud</h3>
                    <div className="space-y-2"><Label htmlFor="healthConditions">Condiciones médicas o restricciones</Label><textarea id="healthConditions" name="healthConditions" placeholder="Ej: hipertensión, diabetes, lesiones..." value={formData.healthConditions} onChange={handleInputChange} className="w-full h-24 px-3 py-2 bg-transparent border border-input rounded-md text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring" /><p className="text-sm text-muted-foreground">Esta información es crucial para crear rutinas seguras.</p></div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">Crear Mi Rutina <ArrowRight className="ml-2 w-5 h-5" /></Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default InitialDataForm;
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Heart, TrendingUp, Award, Calendar } from 'lucide-react';

const OverviewTab = ({ userData, progressData, nutritionPlan, subscription }) => {
  const calculateBMI = () => {
    if (!userData) return 0;
    const weight = parseFloat(userData.weight);
    const height = parseFloat(userData.height) / 100;
    if (height === 0) return 0;
    return Math.round((weight / (height * height)) * 10) / 10;
  };

  const getProgressPercentage = () => {
    if (!userData || progressData.length < 2) return 0;
    
    const initialWeight = progressData[0]?.weight || parseFloat(userData.weight);
    const currentWeight = progressData[progressData.length - 1]?.weight || parseFloat(userData.weight);
    
    if (userData.goal === 'bajar_peso') {
      const targetLoss = initialWeight * 0.1;
      const actualLoss = initialWeight - currentWeight;
      return Math.min(100, Math.max(0, (actualLoss / targetLoss) * 100));
    } else if (userData.goal === 'ganar_musculo') {
      const targetGain = initialWeight * 0.05;
      const actualGain = currentWeight - initialWeight;
      return Math.min(100, Math.max(0, (actualGain / targetGain) * 100));
    }
    
    return 75;
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const stats = [
    {
      label: 'Peso Actual',
      value: `${progressData.length > 0 ? progressData[progressData.length - 1].weight : userData?.weight || 0}kg`,
      icon: Target,
      color: 'text-primary'
    },
    {
      label: 'IMC',
      value: calculateBMI(),
      icon: Heart,
      color: 'text-primary'
    },
    {
      label: 'Progreso',
      value: `${Math.round(getProgressPercentage())}%`,
      icon: TrendingUp,
      color: 'text-primary'
    },
    {
      label: 'Días Activo',
      value: progressData.length * 7,
      icon: Award,
      color: 'text-primary'
    }
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} variants={cardVariants} custom={i}>
            <Card className="bg-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div variants={cardVariants} custom={4}>
        <Card className="bg-card card-hover">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Progreso de Peso
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {progressData.map((data, index) => {
                const minWeight = Math.min(...progressData.map(d => d.weight));
                const maxWeight = Math.max(...progressData.map(d => d.weight));
                const range = maxWeight - minWeight;
                const height = range > 0 ? ((data.weight - minWeight) / range) * 200 + 20 : 110;
                
                return (
                  <div key={index} className="flex flex-col items-center flex-1 group">
                    <div 
                      className="bg-primary rounded-t w-full transition-all duration-300 group-hover:bg-primary/80"
                      style={{ height: `${height}px` }}
                    ></div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(data.date).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div variants={cardVariants} custom={5}>
          <Card className="bg-card card-hover">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Próxima Evaluación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground">Seguimiento nutricional</p>
                  <p className="text-sm text-muted-foreground">
                    {nutritionPlan ? 
                      new Date(nutritionPlan.bimonthlyTracking.nextReview).toLocaleDateString('es-ES') :
                      'No programado'
                    }
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={cardVariants} custom={6}>
          <Card className="bg-card card-hover">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Plan Activo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground">{subscription?.planName || 'Sin suscripción'}</p>
                  <p className="text-sm text-muted-foreground">
                    {subscription ? `$${subscription.price}/mes` : 'Prueba gratuita'}
                  </p>
                </div>
                <Award className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default OverviewTab;
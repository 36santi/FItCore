import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';

const ProgressTab = ({ progressData, userData, handleAddProgress }) => {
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

  const metrics = [
    { title: 'Peso', key: 'weight', unit: 'kg' },
    { title: 'Grasa Corporal', key: 'bodyFat', unit: '%' },
    { title: 'Masa Muscular', key: 'muscle', unit: '%' },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="space-y-6"
    >
      <motion.div variants={cardVariants} custom={0} className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Historial de Progreso</h2>
        <Button onClick={handleAddProgress}>
          <Plus className="w-4 h-4 mr-2" />
          Agregar Medición
        </Button>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {metrics.map((metric, i) => (
          <motion.div key={metric.key} variants={cardVariants} custom={i + 1}>
            <Card className="bg-card card-hover">
              <CardHeader>
                <CardTitle className="text-lg text-primary">{metric.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {progressData.slice(-5).map((data, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-muted-foreground text-sm">{new Date(data.date).toLocaleDateString('es-ES')}</span>
                      <span className="text-foreground font-semibold">{data[metric.key]}{metric.unit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div variants={cardVariants} custom={4}>
        <Card className="bg-card card-hover">
          <CardHeader>
            <CardTitle className="text-lg">Progreso hacia tu objetivo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground">Objetivo: {userData?.goal?.replace('_', ' ')}</span>
                <span className="text-primary font-semibold">{Math.round(getProgressPercentage())}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-3">
                <div 
                  className="progress-bar h-3 rounded-full"
                  style={{ width: `${getProgressPercentage()}%` }}
                ></div>
              </div>
              <p className="text-muted-foreground text-sm">
                ¡Excelente progreso! Sigue así para alcanzar tu objetivo.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ProgressTab;
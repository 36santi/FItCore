import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell } from 'lucide-react';

const RoutineTab = ({ routine }) => {
  if (!routine) {
    return (
      <div className="text-center text-muted-foreground">
        No se ha generado una rutina.
      </div>
    );
  }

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

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="space-y-6"
    >
      <motion.div variants={cardVariants} custom={0}>
        <Card className="bg-card card-hover">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Dumbbell className="w-5 h-5 mr-2 text-primary" />
              Mi Rutina: {routine.type}
            </CardTitle>
            <CardDescription>
              Frecuencia: {routine.frequency} | Intensidad: {routine.intensity}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {routine.exercises.map((exercise, index) => (
                <div key={index} className="flex items-center p-4 bg-background rounded-lg border border-border">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mr-4">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground">{exercise.name}</h4>
                    <p className="text-muted-foreground text-sm">{exercise.description}</p>
                    <div className="flex gap-4 text-sm mt-1">
                      <span className="text-primary">📊 {exercise.sets}</span>
                      <span className="text-primary">⏱️ {exercise.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {routine.recommendations.length > 0 && (
        <motion.div variants={cardVariants} custom={1}>
          <Card className="bg-card card-hover">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Recomendaciones</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-disc list-inside">
                {routine.recommendations.map((rec, index) => (
                  <li key={index} className="text-foreground">{rec}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default RoutineTab;
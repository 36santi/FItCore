import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Utensils } from 'lucide-react';

const NutritionSummary = ({ plan }) => {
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

  const macros = [
    { label: 'Calorías Diarias', value: plan.targetCalories, icon: Utensils },
    { label: 'Proteínas', value: `${plan.dailyMacros.protein}g`, icon: () => <span className="font-bold">P</span> },
    { label: 'Carbohidratos', value: `${plan.dailyMacros.carbs}g`, icon: () => <span className="font-bold">C</span> },
    { label: 'Grasas', value: `${plan.dailyMacros.fats}g`, icon: () => <span className="font-bold">G</span> },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      {macros.map((macro, i) => {
        const Icon = macro.icon;
        return (
          <motion.div key={macro.label} variants={cardVariants} custom={i}>
            <Card className="bg-card card-hover">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-1">{macro.value}</h3>
                <p className="text-muted-foreground text-sm">{macro.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
};

export default NutritionSummary;
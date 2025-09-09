import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Apple } from 'lucide-react';

const NutritionTab = ({ nutritionPlan }) => {
  if (!nutritionPlan) {
    return (
      <div className="text-center text-muted-foreground">
        No se ha generado un plan nutricional.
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

  const macros = [
    { label: 'Calorías/día', value: nutritionPlan.targetCalories, color: 'text-primary' },
    { label: 'Proteínas', value: `${nutritionPlan.dailyMacros.protein}g`, color: 'text-primary' },
    { label: 'Carbohidratos', value: `${nutritionPlan.dailyMacros.carbs}g`, color: 'text-primary' },
    { label: 'Grasas', value: `${nutritionPlan.dailyMacros.fats}g`, color: 'text-primary' },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="space-y-6"
    >
      <div className="grid md:grid-cols-4 gap-4">
        {macros.map((macro, i) => (
          <motion.div key={macro.label} variants={cardVariants} custom={i}>
            <Card className="bg-card card-hover">
              <CardContent className="p-4 text-center">
                <p className={`${macro.color} font-bold text-2xl`}>{macro.value}</p>
                <p className="text-muted-foreground text-sm">{macro.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div variants={cardVariants} custom={4}>
        <Card className="bg-card card-hover">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Apple className="w-5 h-5 mr-2 text-primary" />
              Comidas de Hoy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {nutritionPlan.meals.map((meal) => (
                <div key={meal.id} className="bg-background rounded-lg p-4 border border-border">
                  <h4 className="font-bold text-foreground mb-2">{meal.name}</h4>
                  <p className="text-muted-foreground text-sm mb-3">{meal.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <span className="text-primary font-semibold">{meal.protein}g</span>
                      <p className="text-muted-foreground">Proteína</p>
                    </div>
                    <div className="text-center">
                      <span className="text-primary font-semibold">{meal.carbs}g</span>
                      <p className="text-muted-foreground">Carbos</p>
                    </div>
                    <div className="text-center">
                      <span className="text-primary font-semibold">{meal.fats}g</span>
                      <p className="text-muted-foreground">Grasas</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default NutritionTab;
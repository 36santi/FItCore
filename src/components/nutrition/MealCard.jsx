import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const MealCard = ({ meal, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div variants={cardVariants}>
      <Card
        className="bg-card card-hover cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{meal.name}</CardTitle>
            <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-semibold">
              {meal.calories} cal
            </span>
          </div>
          <p className="text-muted-foreground text-sm pt-1">{meal.description}</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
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
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="border-t border-border pt-4"
            >
              <h4 className="font-semibold mb-2 text-primary">Ingredientes:</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {meal.ingredients.map((ingredient, i) => (
                  <span key={i} className="bg-secondary px-2 py-1 rounded text-sm">
                    {ingredient}
                  </span>
                ))}
              </div>
              <div className="bg-primary/10 border border-primary/20 rounded p-3">
                <p className="text-primary font-semibold text-sm">🍽️ Opción FitCore:</p>
                <p className="text-foreground text-sm">{meal.fitcoreOption}</p>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MealCard;
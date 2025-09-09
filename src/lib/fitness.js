export const generatePersonalizedRoutine = (data) => {
    const { goal, healthConditions, activityLevel, experience, age } = data;
    
    let routineType = '';
    let intensity = '';
    let frequency = '';
    let exercises = [];
    let recommendations = [];

    switch (goal) {
      case 'bajar_peso':
        routineType = 'Pérdida de Peso';
        exercises = [
          { name: 'Cardio HIIT', duration: '20-30 min', sets: '4-5 intervalos', description: 'Intervalos de alta intensidad' },
          { name: 'Sentadillas', duration: '3 series', sets: '12-15 reps', description: 'Fortalece piernas y glúteos' },
          { name: 'Flexiones', duration: '3 series', sets: '8-12 reps', description: 'Trabajo de pecho y brazos' },
          { name: 'Plancha', duration: '3 series', sets: '30-60 seg', description: 'Fortalecimiento del core' },
          { name: 'Burpees', duration: '3 series', sets: '8-10 reps', description: 'Ejercicio completo de cuerpo' }
        ];
        break;
      case 'ganar_musculo':
        routineType = 'Hipertrofia Muscular';
        exercises = [
          { name: 'Press de banca', duration: '4 series', sets: '8-10 reps', description: 'Desarrollo del pecho' },
          { name: 'Sentadilla con peso', duration: '4 series', sets: '8-10 reps', description: 'Fortalece piernas' },
          { name: 'Peso muerto', duration: '4 series', sets: '6-8 reps', description: 'Trabajo de espalda y piernas' },
          { name: 'Press militar', duration: '3 series', sets: '8-10 reps', description: 'Desarrollo de hombros' },
          { name: 'Dominadas', duration: '3 series', sets: '6-8 reps', description: 'Fortalece espalda y brazos' }
        ];
        break;
      case 'mantener':
        routineType = 'Mantenimiento';
        exercises = [
          { name: 'Cardio moderado', duration: '30 min', sets: '1 sesión', description: 'Caminar o trotar suave' },
          { name: 'Sentadillas', duration: '3 series', sets: '10-12 reps', description: 'Mantiene fuerza en piernas' },
          { name: 'Flexiones', duration: '3 series', sets: '8-10 reps', description: 'Mantiene fuerza superior' },
          { name: 'Yoga/Estiramiento', duration: '15 min', sets: '1 sesión', description: 'Flexibilidad y relajación' }
        ];
        break;
      default:
        routineType = 'Acondicionamiento General';
        exercises = [
          { name: 'Cardio variado', duration: '25 min', sets: '1 sesión', description: 'Mejora cardiovascular' },
          { name: 'Circuito funcional', duration: '20 min', sets: '3 rondas', description: 'Ejercicios variados' }
        ];
    }

    if (healthConditions && (healthConditions.toLowerCase().includes('hipertensión') || healthConditions.toLowerCase().includes('cardíaco'))) {
      intensity = 'Baja-Moderada';
      recommendations.push('⚠️ Evita ejercicios de alta intensidad y consulta a tu médico.');
      recommendations.push('💓 Monitorea tu frecuencia cardíaca durante el ejercicio.');
    } else if (experience === 'principiante') {
      intensity = 'Moderada';
      recommendations.push('🎯 Enfócate en la técnica correcta antes de aumentar el peso.');
      recommendations.push('⏰ Descansa 48h entre sesiones del mismo grupo muscular.');
    } else {
      intensity = 'Moderada-Alta';
      recommendations.push('💪 Aumenta progresivamente la intensidad para seguir mejorando.');
    }

    switch (activityLevel) {
      case 'sedentario': frequency = '2-3 días/semana'; break;
      case 'ligero': frequency = '3-4 días/semana'; break;
      case 'moderado': frequency = '4-5 días/semana'; break;
      default: frequency = '5-6 días/semana';
    }

    if (parseInt(age) > 50) {
      recommendations.push('🦴 Incluye ejercicios de equilibrio y flexibilidad.');
    }

    return { type: routineType, intensity, frequency, exercises, recommendations, createdAt: new Date().toISOString() };
};

export const generateNutritionPlan = (data) => {
    const { goal, weight, height, age, gender, healthConditions } = data;
    
    let bmr;
    if (gender === 'masculino') {
      bmr = 88.362 + (13.397 * parseFloat(weight)) + (4.799 * parseFloat(height)) - (5.677 * parseFloat(age));
    } else {
      bmr = 447.593 + (9.247 * parseFloat(weight)) + (3.098 * parseFloat(height)) - (4.330 * parseFloat(age));
    }

    let targetCalories = bmr * 1.5;
    let proteinRatio = 0.25, carbRatio = 0.45, fatRatio = 0.30;

    switch (goal) {
      case 'bajar_peso':
        targetCalories *= 0.85; // Déficit del 15%
        proteinRatio = 0.30; carbRatio = 0.35; fatRatio = 0.35;
        break;
      case 'ganar_musculo':
        targetCalories *= 1.15; // Superávit del 15%
        proteinRatio = 0.35; carbRatio = 0.40; fatRatio = 0.25;
        break;
    }

    const dailyProtein = Math.round((targetCalories * proteinRatio) / 4);
    const dailyCarbs = Math.round((targetCalories * carbRatio) / 4);
    const dailyFats = Math.round((targetCalories * fatRatio) / 9);

    const meals = [
      { id: 1, name: 'Desayuno Energético', calories: Math.round(targetCalories * 0.25), protein: Math.round(dailyProtein * 0.25), carbs: Math.round(dailyCarbs * 0.30), fats: Math.round(dailyFats * 0.25), ingredients: ['Avena', 'Plátano', 'Nueces', 'Yogur'], description: 'Para comenzar el día con energía.', fitcoreOption: 'Bowl de Avena FitCore' },
      { id: 2, name: 'Almuerzo Proteico', calories: Math.round(targetCalories * 0.35), protein: Math.round(dailyProtein * 0.40), carbs: Math.round(dailyCarbs * 0.35), fats: Math.round(dailyFats * 0.30), ingredients: ['Pollo', 'Quinoa', 'Brócoli', 'Aguacate'], description: 'Rico en proteínas y nutrientes.', fitcoreOption: 'Plato Proteico FitCore' },
      { id: 3, name: 'Snack Saludable', calories: Math.round(targetCalories * 0.15), protein: Math.round(dailyProtein * 0.15), carbs: Math.round(dailyCarbs * 0.15), fats: Math.round(dailyFats * 0.20), ingredients: ['Almendras', 'Manzana'], description: 'Para mantener la energía.', fitcoreOption: 'Mix de Frutos Secos' },
      { id: 4, name: 'Cena Ligera', calories: Math.round(targetCalories * 0.25), protein: Math.round(dailyProtein * 0.20), carbs: Math.round(dailyCarbs * 0.20), fats: Math.round(dailyFats * 0.25), ingredients: ['Salmón', 'Espárragos', 'Batata'], description: 'Nutritiva y fácil de digerir.', fitcoreOption: 'Salmón FitCore con vegetales' }
    ];

    let healthRecommendations = [];
    if (healthConditions) {
        if (healthConditions.toLowerCase().includes('diabetes')) healthRecommendations.push('🍎 Controla el índice glucémico de los carbohidratos.');
        if (healthConditions.toLowerCase().includes('hipertensión')) healthRecommendations.push('🧂 Reduce el consumo de sodio.');
    }

    return {
      targetCalories: Math.round(targetCalories),
      dailyMacros: { protein: dailyProtein, carbs: dailyCarbs, fats: dailyFats },
      meals,
      healthRecommendations,
      bimonthlyTracking: {
        nextReview: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        goals: ['Seguimiento de peso', 'Análisis corporal', 'Ajuste de macros']
      },
      createdAt: new Date().toISOString()
    };
};
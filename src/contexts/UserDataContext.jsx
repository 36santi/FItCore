
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

const UserDataContext = createContext();

export const useUserData = () => {
  const context = useContext(UserDataContext);
  if (!context) {
    throw new Error('useUserData debe ser usado dentro de UserDataProvider');
  }
  return context;
};

export const UserDataProvider = ({ children }) => {
  const { user } = useAuth();
  const [userData, setUserData] = useState(null);
  const [routine, setRoutine] = useState(null);
  const [nutritionPlan, setNutritionPlan] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    if (user) {
      const savedData = localStorage.getItem(`fitcore_userdata_${user.id}`);
      if (savedData) {
        const data = JSON.parse(savedData);
        setUserData(data.userData);
        setRoutine(data.routine);
        setNutritionPlan(data.nutritionPlan);
        setSubscription(data.subscription);
        setProgress(data.progress || []);
      }
    }
  }, [user]);

  const saveUserData = (data) => {
    setUserData(data);
    saveToStorage();
  };

  const saveRoutine = (routineData) => {
    setRoutine(routineData);
    saveToStorage();
  };

  const saveNutritionPlan = (nutritionData) => {
    setNutritionPlan(nutritionData);
    saveToStorage();
  };

  const saveSubscription = (subscriptionData) => {
    setSubscription(subscriptionData);
    saveToStorage();
  };

  const addProgress = (progressData) => {
    const newProgress = [...progress, { ...progressData, date: new Date().toISOString() }];
    setProgress(newProgress);
    saveToStorage();
  };

  const saveToStorage = () => {
    if (user) {
      const dataToSave = {
        userData,
        routine,
        nutritionPlan,
        subscription,
        progress
      };
      localStorage.setItem(`fitcore_userdata_${user.id}`, JSON.stringify(dataToSave));
    }
  };

  const value = {
    userData,
    routine,
    nutritionPlan,
    subscription,
    progress,
    saveUserData,
    saveRoutine,
    saveNutritionPlan,
    saveSubscription,
    addProgress
  };

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};

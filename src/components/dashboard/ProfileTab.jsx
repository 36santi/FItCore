import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Heart } from 'lucide-react';

const ProfileTab = ({ user, userData, subscription }) => {
  const calculateBMI = () => {
    if (!userData) return 0;
    const weight = parseFloat(userData.weight);
    const height = parseFloat(userData.height) / 100;
    if (height === 0) return 0;
    return Math.round((weight / (height * height)) * 10) / 10;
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
              <User className="w-5 h-5 mr-2 text-primary" />
              Información Personal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-primary">Datos Básicos</h4>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-muted-foreground">Nombre:</span><span className="text-foreground">{user?.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Email:</span><span className="text-foreground">{user?.email}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Edad:</span><span className="text-foreground">{userData?.age} años</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Género:</span><span className="text-foreground">{userData?.gender}</span></div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-primary">Datos Físicos</h4>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-muted-foreground">Altura:</span><span className="text-foreground">{userData?.height} cm</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Peso inicial:</span><span className="text-foreground">{userData?.weight} kg</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">IMC:</span><span className="text-foreground">{calculateBMI()}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Objetivo:</span><span className="text-foreground">{userData?.goal?.replace('_', ' ')}</span></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {userData?.healthConditions && (
        <motion.div variants={cardVariants} custom={1}>
          <Card className="bg-card card-hover">
            <CardHeader>
              <CardTitle className="text-lg text-primary flex items-center"><Heart className="w-5 h-5 mr-2" />Condiciones de Salud</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{userData.healthConditions}</p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {subscription && (
        <motion.div variants={cardVariants} custom={2}>
          <Card className="bg-card card-hover">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Suscripción Activa</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-foreground font-semibold">{subscription.planName}</p>
                  <p className="text-muted-foreground">${subscription.price}/mes</p>
                </div>
                <div className="text-right">
                  <p className="text-primary font-semibold">Activo</p>
                  <p className="text-muted-foreground text-sm">Desde {new Date(subscription.startDate).toLocaleDateString('es-ES')}</p>
                </div>
              </div>
              <div className="space-y-1">
                {subscription.features.slice(0, 5).map((feature, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProfileTab;
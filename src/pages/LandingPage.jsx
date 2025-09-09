import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Dumbbell, Target, Users, Trophy, ArrowRight, Star } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Target, title: "Rutinas Personalizadas", description: "Algoritmos que crean rutinas según tu objetivo y salud." },
    { icon: Dumbbell, title: "Nutrición Especializada", description: "Catálogo nutricional personalizado y seguimiento." },
    { icon: Users, title: "Seguimiento Profesional", description: "Nutricionistas evalúan tu progreso y ajustan tu plan." },
    { icon: Trophy, title: "Resultados Garantizados", description: "Metodología probada con miles de transformaciones." }
  ];

  const testimonials = [
    { name: "María G.", result: "Perdí 15kg en 4 meses", text: "FitCore cambió mi vida. Las rutinas y el seguimiento nutricional fueron clave." },
    { name: "Carlos R.", result: "Gané 8kg de músculo", text: "El algoritmo de rutinas es increíble. Nunca vi resultados tan rápidos." },
    { name: "Ana M.", result: "Mejoré mi salud", text: "Tengo hipertensión y las rutinas adaptadas me ayudaron a mejorar sin riesgos." }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute top-0 left-0 w-full p-6 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl">FitCore</span>
          </div>
          <Button onClick={() => navigate('/auth')} variant="outline">Iniciar Sesión</Button>
        </div>
      </header>

      <main>
        <section className="min-h-screen flex items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-primary/20"></div>
          <div className="relative z-10 container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-3xl mx-auto"
            >
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black mb-6">
                Transforma Tu Cuerpo. <span className="text-primary">Eleva Tu Vida.</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground mb-12">
                Planes de entrenamiento y nutrición inteligentes, diseñados exclusivamente para ti.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Button onClick={() => navigate('/auth')} size="lg">
                  Comenzar Transformación <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">El Fitness, Reinventado</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Usamos tecnología y ciencia para crear un plan que funciona, se adapta y evoluciona contigo.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-card p-8 rounded-xl border border-border h-full card-hover">
                    <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Transformaciones Reales</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Miles de personas ya han transformado sus vidas con FitCore.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-background p-8 rounded-xl border border-border h-full">
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-primary fill-current" />)}
                    </div>
                    <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
                    <div className="border-t border-border pt-4">
                      <p className="font-bold text-lg">{testimonial.name}</p>
                      <p className="text-primary font-semibold">{testimonial.result}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para tu transformación?</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Únete a miles de personas que ya están viviendo su mejor versión.
              </p>
              <Button onClick={() => navigate('/auth')} size="lg">
                Comenzar Ahora - Es Gratis <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border bg-card">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Dumbbell className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">FitCore</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} FitCore. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;